import { CityEntity } from "src/cities/entities/city.entity";
import { IDaylieSortedForecast } from "./daylieSortedForecast.interface";
import { IBaseEntity } from "src/dataBase/interfaces/IBaseEntity";
import { IWeatherData } from "./weatherData.interface";

export interface IForecast extends IBaseEntity {
  weatherForecast: IWeatherData[];
}