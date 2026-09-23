from uuid import UUID

from src.modules.common.schema import CamelModel


class CitySearchResult(CamelModel):
    """One Open-Meteo hit. Nothing is stored yet, so there is no id."""

    geonames_id: int
    name: str
    country: str
    country_code: str
    state: str | None
    latitude: float
    longitude: float


class CityResponse(CitySearchResult):
    """A city that lives in our database."""

    id: UUID
