import { Column, Entity, OneToOne, PrimaryColumn, Unique } from "typeorm";
import { ICity } from "../interfaces/ICity";
import { BaseEntity } from "src/dataBase/entities/base.entity";

@Entity('city')
export class CityEntity extends BaseEntity implements ICity {
  @Column({ unique: true })
  openWeatherId: number;

  @Column()
  name: string;

  @Column()
  country: string;

  @Column()
  countryCode: string;

  @Column()
  state: string;

  @Column()
  longitude: string;

  @Column()
  latitude: string;
}
