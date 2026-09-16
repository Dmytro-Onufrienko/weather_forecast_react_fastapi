from typing import Any
from uuid import UUID

from sqlalchemy.ext.asyncio import AsyncSession

from src.modules.common.model import BaseEntity


class BaseRepository[ModelT: BaseEntity]:
    model: type[ModelT]

    def __init__(self, session: AsyncSession) -> None:
        self.session = session

    async def get_by_id(self, entity_id: UUID) -> ModelT | None:
        return await self.session.get(self.model, entity_id)

    async def create(self, **values: Any) -> ModelT:
        """Build and persist an entity.

        Takes plain values, never a schema: the repository must stay usable
        outside the HTTP layer. `flush` sends the INSERT and populates `id`
        without ending the transaction - the commit belongs to `get_session`.
        """
        entity = self.model(**values)
        self.session.add(entity)
        await self.session.flush()

        return entity
