import {
  Column,
  Entity,
  OneToMany,
} from 'typeorm';
import { IUser } from '../interfaces/IUser';
import { BaseEntity } from 'src/dataBase/entities/base.entity';
import { UserCityEntity } from 'src/cities/entities/userCity.entity';

@Entity('user')
export class UserEntity extends BaseEntity implements IUser {
  @Column({ unique: true })
  email: string;

  @Column({ select: false })
  password: string;
  
  @OneToMany(() => UserCityEntity, (userCity) => userCity.user)
  cities: UserCityEntity[];
}