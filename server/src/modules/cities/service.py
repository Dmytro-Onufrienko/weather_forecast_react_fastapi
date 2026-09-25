from uuid import UUID

from fastapi import HTTPException, status
from pydantic import TypeAdapter
from redis.asyncio import Redis

from src.core.config import settings
from src.modules.cities import geocoding
from src.modules.cities.models import City
from src.modules.cities.repository import CityRepository
from src.modules.cities.schemas import CitySearchResult

MIN_PREFIX_LENGTH = 2

_results = TypeAdapter(list[CitySearchResult])


class CityService:
    def __init__(self, repository: CityRepository, redis: Redis) -> None:
        self.repository = repository
        self.redis = redis

    async def search(self, prefix: str, limit: int) -> list[CitySearchResult]:
        prefix = prefix.strip()

        if len(prefix) < MIN_PREFIX_LENGTH:
            return []

        key = f"city_search:{prefix.casefold()}:{limit}"

        if cached := await self.redis.get(key):
            return _results.validate_json(cached)

        results = await geocoding.search(prefix, limit)

        await self.redis.set(key, _results.dump_json(results), ex=settings.city_search_ttl)

        return results

    async def get_by_geonames_id(self, geonames_id: int) -> CitySearchResult:
        """Coordinates for the forecast. The city needs not be in our database:
        the client asks for whatever it picked out of the search results."""
        key = f"city:{geonames_id}"

        if cached := await self.redis.get(key):
            return CitySearchResult.model_validate_json(cached)

        city = await geocoding.get(geonames_id)
        
        if city is None:
            raise HTTPException(status.HTTP_404_NOT_FOUND, "City not found")

        await self.redis.set(key, city.model_dump_json(), ex=settings.city_search_ttl)

        return city

    async def get_user_cities(self, user_id: UUID) -> list[City]:
        return await self.repository.get_user_cities(user_id)
