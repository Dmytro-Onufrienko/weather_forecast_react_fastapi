from pydantic import EmailStr

from src.modules.common.schema import CamelModel


class SignInRequest(CamelModel):
    email: EmailStr
    password: str
