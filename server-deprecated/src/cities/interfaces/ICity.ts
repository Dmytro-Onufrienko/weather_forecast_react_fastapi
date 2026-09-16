import { IBaseEntity } from "src/dataBase/interfaces/IBaseEntity";

export interface ICity extends IBaseEntity {
  openWeatherId: number;
  
  name: string;

  country: string

  countryCode: string;

  state: string;

  longitude: string;

  latitude: string;
}