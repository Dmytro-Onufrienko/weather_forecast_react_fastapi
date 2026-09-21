from uuid import UUID

from sqlalchemy import select

from src.modules.cities.models import City, UserCity
from src.modules.common.repository import BaseRepository


class CityRepository(BaseRepository[City]):
    model = City

    async def get_user_cities(self, user_id: UUID) -> list[City]:
        result = await self.session.execute(
            select(City).join(UserCity, UserCity.city_id == City.id).where(UserCity.user_id == user_id)
        )

        return list(result.scalars())
