from typing import Annotated
from uuid import UUID

import jwt
from fastapi import Cookie, Depends
from sqlalchemy.ext.asyncio import AsyncSession

from src.core.database import get_session
from src.core.redis_client import redis
from src.core.security import decode_token
from src.modules.auth.service import AuthService, unauthorized
from src.modules.user.repository import UserRepository


def get_auth_service(session: Annotated[AsyncSession, Depends(get_session)]) -> AuthService:
    return AuthService(UserRepository(session), redis)


async def current_user_id(
    access_token: Annotated[str | None, Cookie(alias="accessToken")] = None,
) -> UUID:
    """The guard. Add `user_id: CurrentUserId` to any handler to protect it."""
    try:
        claims = decode_token(access_token or "", "access")
    except jwt.InvalidTokenError:
        raise unauthorized() from None

    return UUID(claims["sub"])


AuthServiceDep = Annotated[AuthService, Depends(get_auth_service)]
CurrentUserId = Annotated[UUID, Depends(current_user_id)]
