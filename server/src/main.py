from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

# Registers every model: relationships refer to each other by name and fail
# to resolve unless all mapped classes have been imported.
import src.models
from src.core.config import settings
from src.modules.auth.router import router as auth_router


def create_app() -> FastAPI:
    app = FastAPI(title="Weather Forecast API")

    app.add_middleware(
        CORSMiddleware,
        allow_origins=[settings.cors_origin],
        allow_credentials=True,
        allow_methods=["*"],
        allow_headers=["*"],
    )

    app.include_router(auth_router)

    @app.get("/health")
    async def health() -> dict[str, str]:
        return {"status": "ok", "environment": settings.environment}

    return app


app = create_app()
