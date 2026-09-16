from argon2 import PasswordHasher
from argon2.exceptions import VerifyMismatchError
from datetime import datetime, timedelta, UTC
import jwt

from src.core.config import settings


hasher = PasswordHasher()

def hash_password(raw: str) -> str:
    return hasher.hash(raw)

def verify_password(hashed: str, raw: str) -> bool:
    try:
        return hasher.verify(hashed, raw)
    except VerifyMismatchError:
        return False

def encode_token(payload: dict, ttl: int) -> str:
    return jwt.encode(
        {
            **payload,
            "exp": datetime.now(tz=UTC) + timedelta(seconds=ttl),
            "aud": settings.jwt_audience,
            "iss": settings.jwt_issuer,
        },
        settings.jwt_secret,
        algorithm="HS256",
    )