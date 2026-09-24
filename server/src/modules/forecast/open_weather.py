from datetime import UTC, datetime

import httpx

from src.core.config import settings
from src.modules.forecast.schemas import Forecast, WeatherData


def _to_weather(entry: dict) -> WeatherData:
    return WeatherData(
        weather=entry["weather"][0]["main"],
        icon=entry["weather"][0]["icon"],
        temperature=entry["main"]["temp"],
        feels_like=entry["main"]["feels_like"],
        humidity=entry["main"]["humidity"],
        pressure=entry["main"]["pressure"],
        wind=entry["wind"]["speed"],
        # Only the forecast entries carry a time; "now" has none.
        weather_time=datetime.fromtimestamp(entry["dt"], UTC),
    )


async def _get(path: str, latitude: float, longitude: float) -> dict:
    # ponytail: a client per call, same as the geocoding one. Responses are
    # cached for hours, so a shared client buys nothing yet.
    async with httpx.AsyncClient(timeout=5) as client:
        response = await client.get(
            f"{settings.open_weather_api_link}/{path}",
            params={
                "lat": latitude,
                "lon": longitude,
                "units": "metric",
                "appid": settings.open_weather_api_key,
            },
        )
    response.raise_for_status()

    return response.json()


async def current(latitude: float, longitude: float) -> WeatherData:
    return _to_weather(await _get("weather", latitude, longitude))


async def hourly(latitude: float, longitude: float) -> Forecast:
    payload = await _get("forecast", latitude, longitude)

    return Forecast(
        weather_forecast=[_to_weather(entry) for entry in payload["list"]],
        updated_at=datetime.now(UTC),
    )
