import { IsNotEmpty, IsNumber } from "class-validator";
import { Entity, JoinColumn, ManyToOne } from "typeorm";
import { BaseEntity } from "src/dataBase/entities/base.entity";
import { IUserCity } from "src/dataBase/interfaces/IUserCity";
import { UserEntity } from "src/user/entities/user.entity";
import { CityEntity } from "./city.entity";


@Entity('user_city')
export class UserCityEntity extends BaseEntity implements IUserCity {
  @ManyToOne(() => UserEntity, (user) => user.cities)
  @JoinColumn({ name: 'userId' })
  @IsNotEmpty()
  @IsNumber()
  user: UserEntity;

  @ManyToOne(() => CityEntity, (сity) => сity)
  city: CityEntity;
}