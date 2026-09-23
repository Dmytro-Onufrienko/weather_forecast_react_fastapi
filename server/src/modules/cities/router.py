from typing import Annotated

from fastapi import APIRouter, Query

from src.modules.auth.dependencies import CurrentUserId
from src.modules.cities.dependencies import CityServiceDep
from src.modules.cities.models import City
from src.modules.cities.schemas import CityResponse, CitySearchResult

router = APIRouter(tags=["cities"])


@router.get("/cities")
async def search_cities(
    service: CityServiceDep,
    _user_id: CurrentUserId,
    prefix: str = "",
    limit: Annotated[int, Query(ge=1, le=50)] = 10,
) -> list[CitySearchResult]:
    return await service.search(prefix, limit)


@router.get("/user/cities", response_model=list[CityResponse])
async def get_user_cities(user_id: CurrentUserId, service: CityServiceDep) -> list[City]:
    return await service.get_user_cities(user_id)
