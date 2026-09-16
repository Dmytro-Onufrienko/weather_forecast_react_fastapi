"""Single import point for every mapped class.

Alembic only sees the tables that have been imported by the time it inspects
`Base.metadata`, so autogenerate reads this module.
"""

from src.modules.common.model import Base
from src.modules.cities.models import City, UserCity
from src.modules.user.models import User

__all__ = ["Base", "City", "User", "UserCity"]
