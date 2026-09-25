import httpx

from src.core.config import settings
from src.modules.cities.schemas import CitySearchResult


def _to_result(hit: dict) -> CitySearchResult:
    return CitySearchResult(
        geonames_id=hit["id"],
        name=hit["name"],
        country=hit.get("country", ""),
        country_code=hit.get("country_code", ""),
        state=hit.get("admin1"),
        latitude=hit["latitude"],
        longitude=hit["longitude"],
    )


async def get(geonames_id: int) -> CitySearchResult | None:
    """Look one city up by its GeoNames id, which is what the client sends."""
    async with httpx.AsyncClient(timeout=5) as client:
        response = await client.get(
            f"{settings.geocoding_api_link}/get", params={"id": geonames_id}
        )

    # An unknown id answers 400, not 404: {"error": true, "reason": "..."}.
    if response.status_code in (httpx.codes.BAD_REQUEST, httpx.codes.NOT_FOUND):
        return None
    response.raise_for_status()

    return _to_result(response.json())


async def search(prefix: str, limit: int) -> list[CitySearchResult]:
    async with httpx.AsyncClient(timeout=5) as client:
        response = await client.get(
            f"{settings.geocoding_api_link}/search",
            params={"name": prefix, "count": limit, "format": "json"},
        )
    response.raise_for_status()

    return [_to_result(hit) for hit in response.json().get("results", [])]
