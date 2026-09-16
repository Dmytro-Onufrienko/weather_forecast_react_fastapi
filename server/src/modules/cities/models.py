import uuid
from typing import TYPE_CHECKING

from sqlalchemy import BigInteger, Float, ForeignKey, String, UniqueConstraint
from sqlalchemy.orm import Mapped, mapped_column, relationship

from src.modules.common.model import BaseEntity

if TYPE_CHECKING:
    from src.modules.user.models import User


class City(BaseEntity):
    """A local cache of one GeoNames record, keyed by our own id."""

    __tablename__ = "city"

    geonames_id: Mapped[int] = mapped_column(BigInteger, unique=True, index=True)

    name: Mapped[str] = mapped_column(String(255))
    country: Mapped[str] = mapped_column(String(255))
    country_code: Mapped[str] = mapped_column(String(2))
    state: Mapped[str | None] = mapped_column(String(255))
    latitude: Mapped[float] = mapped_column(Float)
    longitude: Mapped[float] = mapped_column(Float)


class UserCity(BaseEntity):
    """Link table: which cities a given user follows."""

    __tablename__ = "user_city"
    __table_args__ = (UniqueConstraint("user_id", "city_id", name="uq_user_city"),)

    user_id: Mapped[uuid.UUID] = mapped_column(
        ForeignKey("user.id", ondelete="CASCADE"), index=True
    )
    city_id: Mapped[uuid.UUID] = mapped_column(
        ForeignKey("city.id", ondelete="CASCADE"), index=True
    )

    user: Mapped["User"] = relationship(back_populates="cities")
    city: Mapped["City"] = relationship()
