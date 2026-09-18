from typing import Annotated

from fastapi import APIRouter, Cookie, Response

from src.core.config import settings
from src.modules.auth.dependencies import AuthServiceDep
from src.modules.auth.schemas import SignInRequest
from src.modules.auth.service import TokenPair

router = APIRouter(prefix="/auth", tags=["auth"])

RefreshTokenCookie = Annotated[str | None, Cookie(alias="refreshToken")]


def set_token_cookies(response: Response, tokens: TokenPair) -> None:
    access_token, refresh_token = tokens

    for name, value, max_age in (
        ("accessToken", access_token, settings.jwt_ttl),
        ("refreshToken", refresh_token, settings.jwt_refresh_ttl),
    ):
        response.set_cookie(
            name,
            value,
            max_age=max_age,
            httponly=True,
            secure=settings.cookie_secure,
            samesite=settings.cookie_samesite,
        )


@router.post("/login")
async def login(payload: SignInRequest, response: Response, service: AuthServiceDep) -> None:
    set_token_cookies(response, await service.sign_in(payload))


@router.post("/refresh-token")
async def refresh_token(
    response: Response, service: AuthServiceDep, refresh_token: RefreshTokenCookie = None
) -> None:
    set_token_cookies(response, await service.refresh(refresh_token))


@router.post("/logout")
async def logout(
    response: Response, service: AuthServiceDep, refresh_token: RefreshTokenCookie = None
) -> None:
    await service.sign_out(refresh_token)

    for name in ("accessToken", "refreshToken"):
        response.delete_cookie(
            name,
            httponly=True,
            secure=settings.cookie_secure,
            samesite=settings.cookie_samesite,
        )
