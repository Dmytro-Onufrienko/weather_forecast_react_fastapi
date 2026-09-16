import { ICity } from "src/cities/interfaces/ICity";

export interface IResponseWeatherData {
  main: {
    temp: number;
    feels_like: number;
    pressure: number;
    humidity: number;
  };
  weather: {
    main: string;
    icon: string;
  }[];
  wind: {
    speed: number;
  };
  dt_txt?: string;
}

export interface IOpenWeatherResponse {
  list: IResponseWeatherData[];
  city: ICity;
}
