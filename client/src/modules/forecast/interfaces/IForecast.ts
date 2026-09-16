import { ICity } from "@src/modules/cities/interfaces/ICity";
import { IWeatherData } from "./IWeatherData";

export interface IForecast {
  updatedAt: Date | string;

  city: ICity

  weatherForecast: IWeatherData[];
}