import { IForecastResponse } from "./IForecastResponse";
import { IWeatherData } from "./IWeatherData";

export interface IForecastState {
  forecast: IForecastResponse | undefined,
  currentWeather: Record<number, IWeatherData | undefined> | undefined
}