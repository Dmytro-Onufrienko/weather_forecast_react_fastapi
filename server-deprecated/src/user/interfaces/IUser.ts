import { UserCityEntity } from "src/cities/entities/userCity.entity";
import { IBaseEntity } from "src/dataBase/interfaces/IBaseEntity";

export interface IUser extends IBaseEntity {
  email: string;

  password: string;
  
  cities: UserCityEntity[];
}
