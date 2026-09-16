import { IWeatherData } from "./weatherData.interface";

export interface IDaylieSortedForecast {
  [key: string]: IWeatherData[]
}