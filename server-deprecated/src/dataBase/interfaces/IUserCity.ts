import { ICity } from "src/cities/interfaces/ICity";
import { IBaseEntity } from "./IBaseEntity";
import { UserEntity } from "src/user/entities/user.entity";

export interface IUserCity extends IBaseEntity {
  city: ICity;
  
  user: UserEntity;
}