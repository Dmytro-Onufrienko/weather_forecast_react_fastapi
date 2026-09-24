from datetime import datetime

from src.modules.common.schema import CamelModel


class WeatherData(CamelModel):
    """One moment of weather. `hour` is absent on purpose: the client derives it."""

    weather: str
    icon: str
    temperature: float
    feels_like: float
    humidity: int
    pressure: int
    wind: float
    weather_time: datetime


class Forecast(CamelModel):
    weather_forecast: list[WeatherData]
    updated_at: datetime
