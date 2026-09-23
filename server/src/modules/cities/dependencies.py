from typing import Annotated

from fastapi import Depends
from sqlalchemy.ext.asyncio import AsyncSession

from src.core.database import get_session
from src.core.redis_client import redis
from src.modules.cities.repository import CityRepository
from src.modules.cities.service import CityService


def get_city_service(session: Annotated[AsyncSession, Depends(get_session)]) -> CityService:
    return CityService(CityRepository(session), redis)


CityServiceDep = Annotated[CityService, Depends(get_city_service)]
