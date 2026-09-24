from fastapi import APIRouter

from src.modules.auth.dependencies import CurrentUserId
from src.modules.forecast.dependencies import ForecastServiceDep
from src.modules.forecast.schemas import Forecast, WeatherData

router = APIRouter(prefix="/weather", tags=["weather"])


@router.get("/current/{city_id}")
async def get_current_weather(
    city_id: int, service: ForecastServiceDep, _user_id: CurrentUserId
) -> WeatherData:
    """`city_id` is the GeoNames id, the same one the search returns."""
    return await service.current(city_id)


@router.get("/hourly/{city_id}")
async def get_hourly_weather(
    city_id: int, service: ForecastServiceDep, _user_id: CurrentUserId
) -> Forecast:
    return await service.hourly(city_id)
