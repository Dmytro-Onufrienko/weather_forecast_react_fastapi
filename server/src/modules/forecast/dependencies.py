from typing import Annotated

from fastapi import Depends

from src.core.redis_client import redis
from src.modules.cities.dependencies import CityServiceDep
from src.modules.forecast.service import ForecastService


def get_forecast_service(cities: CityServiceDep) -> ForecastService:
    return ForecastService(cities, redis)


ForecastServiceDep = Annotated[ForecastService, Depends(get_forecast_service)]
