import { Injectable } from '@nestjs/common';
import { IWeatherData } from 'src/forecast/interfaces/weatherData.interface';
import { IOpenWeatherResponse, IResponseWeatherData } from 'src/forecast/interfaces/openWeatherResponse.interface';
import { IForecast } from './interfaces/IForecast';
import { OpenWeatherApi } from './api/OpetnWeatherApi';


@Injectable()
export class OpenWeatherService {
  constructor(
    private readonly openWeatherApi: OpenWeatherApi,
  ) {}

  async getCurrentWeather(cityId: number): Promise<IWeatherData> {
    const { data: currentForecast } = await this.openWeatherApi.getCurrentWeather(cityId);
    const parsedForecast: IWeatherData = this.formatHourlyForecast(currentForecast);

    return parsedForecast;
  }

  async getHourlyWeather(cityId: number) {
    const { data: currentForecast } = await this.openWeatherApi.getHourlyWeather(cityId);
    const parsedForecast: IForecast = await this.parseDaylieForecast(currentForecast);
    
    return parsedForecast;
  }

  async parseDaylieForecast(forecast: IOpenWeatherResponse): Promise<IForecast> {
    const weatherForecast = forecast.list.map((day) => {
      return this.formatHourlyForecast(day);
    });
    const updatedAt: Date = new Date();

    return { weatherForecast, updatedAt } as IForecast;
  }

  formatHourlyForecast(hourlyForecast: IResponseWeatherData): IWeatherData {
    const { dt_txt } = hourlyForecast
    return {
      weather: hourlyForecast.weather[0].main,
      icon: hourlyForecast.weather[0].icon,
      temperature: hourlyForecast.main.temp,
      feelsLike: hourlyForecast.main.feels_like,
      humidity: hourlyForecast.main.humidity,
      pressure: hourlyForecast.main.pressure,
      wind: hourlyForecast.wind.speed,
      weatherTime: dt_txt ? new Date(dt_txt) : new Date(),
    }
  }
}
