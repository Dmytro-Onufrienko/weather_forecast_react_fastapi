import { ArrayMaxSize, Equals, IsArray, IsEmail, IsEmpty } from "class-validator";
import { BaseDto } from "src/common/dto/BaseDto";
import { IUserCity } from "src/dataBase/interfaces/IUserCity";
import { IUser } from "src/user/interfaces/IUser";

export class UserDto extends BaseDto implements IUser {
  @IsEmail()
  email: string;

  @IsEmpty()
  @Equals(undefined)
  password: string

  @IsArray()
  @ArrayMaxSize(10)
  cities: IUserCity[]
}