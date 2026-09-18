from datetime import UTC, datetime, timedelta
from typing import Any, Literal

import jwt
from argon2 import PasswordHasher
from argon2.exceptions import VerifyMismatchError

from src.core.config import settings

type TokenType = Literal["access", "refresh"]

hasher = PasswordHasher()


def hash_password(raw: str) -> str:
    return hasher.hash(raw)


def verify_password(hashed: str, raw: str) -> bool:
    try:
        return hasher.verify(hashed, raw)
    except VerifyMismatchError:
        return False


def encode_token(payload: dict[str, Any], token_type: TokenType, ttl: int) -> str:
    return jwt.encode(
        {
            **payload,
            "type": token_type,
            "exp": datetime.now(tz=UTC) + timedelta(seconds=ttl),
            "aud": settings.jwt_audience,
            "iss": settings.jwt_issuer,
        },
        settings.jwt_secret,
        algorithm="HS256",
    )


def decode_token(token: str, token_type: TokenType) -> dict[str, Any]:
    claims: dict[str, Any] = jwt.decode(
        token,
        settings.jwt_secret,
        algorithms=["HS256"],
        audience=settings.jwt_audience,
        issuer=settings.jwt_issuer,
    )

    if claims.get("type") != token_type:
        raise jwt.InvalidTokenError("Unexpected token type")

    return claims
