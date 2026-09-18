import uuid
from uuid import UUID

import jwt
from fastapi import HTTPException, status
from redis.asyncio import Redis

from src.core.config import settings
from src.core.security import decode_token, encode_token, hash_password, verify_password
from src.modules.auth.schemas import SignInRequest
from src.modules.user.repository import UserRepository

INVALID_CREDENTIALS = "Email or password are incorrect!"
DUMMY_HASH = hash_password("dummy-password")

type TokenPair = tuple[str, str]


def unauthorized(detail: str = "Access denied") -> HTTPException:
    return HTTPException(status_code=status.HTTP_401_UNAUTHORIZED, detail=detail)


class AuthService:
    def __init__(self, users: UserRepository, redis: Redis) -> None:
        self.users = users
        self.redis = redis

    async def sign_in(self, payload: SignInRequest) -> TokenPair:
        user = await self.users.get_by_email(payload.email)
        password_matches = verify_password(
            user.password if user else DUMMY_HASH, payload.password
        )

        if not user or not password_matches:
            raise unauthorized(INVALID_CREDENTIALS)

        return await self._issue_tokens(user.id)

    async def refresh(self, refresh_token: str | None) -> TokenPair:
        user_id, token_id = self._read_refresh_token(refresh_token)

        if await self.redis.getdel(self._key(user_id)) != token_id:
            raise unauthorized()

        return await self._issue_tokens(user_id)

    async def sign_out(self, refresh_token: str | None) -> None:
        try:
            user_id, _ = self._read_refresh_token(refresh_token)
        except HTTPException:
            return

        await self.redis.delete(self._key(user_id))

    async def _issue_tokens(self, user_id: UUID) -> TokenPair:
        token_id = str(uuid.uuid4())
        subject = {"sub": str(user_id)}

        await self.redis.set(self._key(user_id), token_id, ex=settings.jwt_refresh_ttl)

        return (
            encode_token(subject, "access", settings.jwt_ttl),
            encode_token({**subject, "jti": token_id}, "refresh", settings.jwt_refresh_ttl),
        )

    @staticmethod
    def _read_refresh_token(token: str | None) -> tuple[UUID, str]:
        try:
            claims = decode_token(token or "", "refresh")
        except jwt.InvalidTokenError:
            raise unauthorized() from None

        return UUID(claims["sub"]), claims["jti"]

    @staticmethod
    def _key(user_id: UUID) -> str:
        return f"refresh-token:{user_id}"
