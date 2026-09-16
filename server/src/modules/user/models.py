from typing import TYPE_CHECKING

from sqlalchemy import String
from sqlalchemy.orm import Mapped, mapped_column, relationship

from src.modules.common.model import BaseEntity

if TYPE_CHECKING:
    from src.modules.cities.models import UserCity


class User(BaseEntity):
    __tablename__ = "user"

    email: Mapped[str] = mapped_column(String(255), unique=True, index=True)
    password: Mapped[str] = mapped_column(String(255))

    cities: Mapped[list["UserCity"]] = relationship(
        back_populates="user",
        cascade="all, delete-orphan",
    )
