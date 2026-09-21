from functools import lru_cache
from pathlib import Path
from typing import Literal

from pydantic import Field
from pydantic_settings import BaseSettings, SettingsConfigDict

BASE_DIR = Path(__file__).resolve().parents[2]


class Settings(BaseSettings):
    model_config = SettingsConfigDict(
        env_file=BASE_DIR / ".env",
        env_file_encoding="utf-8",
        extra="ignore",
    )

    # --- Environment ----------------------------------------------------
    environment: Literal["local", "production"] = "local"

    # --- API ------------------------------------------------------------
    app_host: str = "127.0.0.1"
    app_port: int = 8000
    cors_origin: str = "http://localhost:5173"
    # Public path a reverse proxy serves the API under; keeps the docs and
    # generated URLs correct when it is not the root.
    root_path: str = ""

    # --- Postgres -------------------------------------------------------
    db_host: str = "localhost"
    db_port: int = 5432
    db_username: str = "hokage"
    db_password: str = "hokage"
    db_name: str = "weather"

    # --- Redis ----------------------------------------------------------
    redis_host: str = "localhost"
    redis_port: int = 6379

    # --- JWT ------------------------------------------------------------
    jwt_secret: str = Field(min_length=32)
    jwt_audience: str = "weather-forecast"
    jwt_issuer: str = "weather-forecast"
    jwt_ttl: int = 900  # access token, seconds
    jwt_refresh_ttl: int = 604_800  # refresh token, seconds

    # --- OpenWeather ----------------------------------------------------
    open_weather_api_link: str = "https://api.openweathermap.org/data/2.5"
    open_weather_api_key: str = Field(min_length=16)

    # --- Open-Meteo (geocoding, needs no key) ---------------------------
    geocoding_api_link: str = "https://geocoding-api.open-meteo.com/v1"

    # --- Cache TTLs, seconds --------------------------------------------
    forecast_ttl: int = 10_800  # 3 hours - OpenWeather does not refresh faster
    city_search_ttl: int = 86_400

    # --- Derived values ---------------------------------------------------

    @property
    def database_url(self) -> str:
        """The driver is mandatory: without +asyncpg SQLAlchemy picks the sync one."""
        return (
            f"postgresql+asyncpg://{self.db_username}:{self.db_password}"
            f"@{self.db_host}:{self.db_port}/{self.db_name}"
        )

    @property
    def redis_url(self) -> str:
        return f"redis://{self.redis_host}:{self.redis_port}"

    @property
    def is_production(self) -> bool:
        return self.environment == "production"

    @property
    def cookie_secure(self) -> bool:
        """Browsers drop Secure cookies over plain http, so it stays off locally."""
        return self.is_production

    @property
    def cookie_samesite(self) -> Literal["lax", "none"]:
        """None requires Secure, so locally only lax is usable.

        The client on :5173 and the API on :8000 are the same site (the port
        does not count), which makes Lax perfectly sufficient for development.
        """
        return "none" if self.is_production else "lax"


@lru_cache
def get_settings() -> Settings:
    """Entry point for injection via Depends and for overriding in tests."""
    # type checkers see the secrets as required constructor arguments, but
    # pydantic-settings fills them from the environment at runtime.
    return Settings()  # type: ignore[call-arg]


settings = get_settings()
