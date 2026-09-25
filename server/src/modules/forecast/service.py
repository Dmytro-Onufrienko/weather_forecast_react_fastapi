from redis.asyncio import Redis

from src.core.config import settings
from src.modules.cities.service import CityService
from src.modules.forecast import open_weather
from src.modules.forecast.schemas import Forecast, WeatherData


class ForecastService:
    def __init__(self, cities: CityService, redis: Redis) -> None:
        self.cities = cities
        self.redis = redis

    async def current(self, geonames_id: int) -> WeatherData:
        key = f"weather:current:{geonames_id}"

        if cached := await self.redis.get(key):
            return WeatherData.model_validate_json(cached)

        city = await self.cities.get_by_geonames_id(geonames_id)
        weather = await open_weather.current(city.latitude, city.longitude)
        
        await self.redis.set(key, weather.model_dump_json(), ex=settings.forecast_ttl)

        return weather

    async def hourly(self, geonames_id: int) -> Forecast:
        key = f"weather:hourly:{geonames_id}"

        if cached := await self.redis.get(key):
            return Forecast.model_validate_json(cached)

        city = await self.cities.get_by_geonames_id(geonames_id)
        forecast = await open_weather.hourly(city.latitude, city.longitude)

        await self.redis.set(key, forecast.model_dump_json(), ex=settings.forecast_ttl)

        return forecast
