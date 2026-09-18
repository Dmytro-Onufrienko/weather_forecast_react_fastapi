from fastapi import APIRouter, status

from src.modules.auth.dependencies import CurrentUserId
from src.modules.user.dependencies import UserServiceDep
from src.modules.user.models import User
from src.modules.user.schemas import CreateUserRequest, UserResponse

router = APIRouter(prefix="/user", tags=["user"])


@router.post("", status_code=status.HTTP_201_CREATED, response_model=UserResponse)
async def create_user(payload: CreateUserRequest, service: UserServiceDep) -> User:
    return await service.create_user(payload)



@router.get("", response_model=UserResponse)
async def get_current_user(user_id: CurrentUserId, service: UserServiceDep) -> User:
    return await service.get_by_id(user_id)
