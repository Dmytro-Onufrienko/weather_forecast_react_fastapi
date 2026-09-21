from uuid import UUID

from src.modules.common.schema import CamelModel


class CityResponse(CamelModel):
    id: UUID
    geonames_id: int
    name: str
    country: str
    country_code: str
    state: str | None
    latitude: float
    longitude: float
