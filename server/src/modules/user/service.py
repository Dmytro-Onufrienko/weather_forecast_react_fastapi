from uuid import UUID

from fastapi import HTTPException, status

from src.core.security import hash_password
from src.modules.user.models import User
from src.modules.user.repository import UserRepository
from src.modules.user.schemas import CreateUserRequest


class UserService:
    def __init__(self, repository: UserRepository) -> None:
        self.repository = repository

    async def get_by_id(self, user_id: UUID) -> User:
        user = await self.repository.get_by_id(user_id)

        if not user:
            raise HTTPException(
                status_code=status.HTTP_404_NOT_FOUND,
                detail="User not found",
            )

        return user

    async def get_by_email(self, email: str) -> User:
        user = await self.repository.get_by_email(email)

        if not user:
            raise HTTPException(
                status_code=status.HTTP_404_NOT_FOUND,
                detail="User not found",
            )

        return user

    async def create_user(self, payload: CreateUserRequest) -> User:
        existing_user = await self.repository.get_by_email(payload.email)

        if existing_user:
            raise HTTPException(
                status_code=status.HTTP_400_BAD_REQUEST,
                detail="Email is already taken",
            )

        return await self.repository.create(
            email=payload.email,
            password=hash_password(payload.password),
        )
