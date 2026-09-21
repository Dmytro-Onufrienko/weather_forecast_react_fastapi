from typing import Annotated

from fastapi import APIRouter, Depends
from sqlalchemy.ext.asyncio import AsyncSession

from src.core.database import get_session
from src.modules.auth.dependencies import CurrentUserId
from src.modules.cities.models import City
from src.modules.cities.repository import CityRepository
from src.modules.cities.schemas import CityResponse

router = APIRouter(prefix="/cities", tags=["cities"])


def get_city_repository(session: Annotated[AsyncSession, Depends(get_session)]) -> CityRepository:
    return CityRepository(session)


CityRepositoryDep = Annotated[CityRepository, Depends(get_city_repository)]


@router.get("", response_model=list[CityResponse])
async def get_user_cities(user_id: CurrentUserId, repository: CityRepositoryDep) -> list[City]:
    return await repository.get_user_cities(user_id)
