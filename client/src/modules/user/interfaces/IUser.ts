import { ICity } from "@cities/interfaces/ICity";

export interface IUser {
  id: string;
  email: string;
  cities: ICity[]
}