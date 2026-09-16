import { ICity } from "@cities/interfaces/ICity";

export interface IUser {
  id: number;
  email: string;
  cities: ICity[]
}