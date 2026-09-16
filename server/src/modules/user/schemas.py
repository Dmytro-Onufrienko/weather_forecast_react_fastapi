from uuid import UUID

from pydantic import EmailStr, Field

from src.modules.common.schema import CamelModel


class CreateUserRequest(CamelModel):
    email: EmailStr
    password: str = Field(min_length=6)


class UserResponse(CamelModel):
    """What the client gets back. `password` is absent on purpose: a field that
    is not declared here can never leak into a response."""

    id: UUID
    email: EmailStr
