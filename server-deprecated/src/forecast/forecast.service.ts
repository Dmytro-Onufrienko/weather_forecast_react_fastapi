import { Inject, Injectable } from '@nestjs/common';
import { CACHE_MANAGER } from '@nestjs/cache-manager';
import { OpenWeatherService } from './open-weather.service';
import { CitiesService } from 'src/cities/cities.service';
import { IForecast } from './interfaces/IForecast';
import { IWeatherData } from './interfaces/weatherData.interface';
import { ForecastStorage } from './forecastStorage/forecastStorage';
import { Cache } from 'cache-manager';


@Injectable()
export class ForecastService {
  constructor(
    private readonly openWeatherService: OpenWeatherService,
    @Inject(CitiesService)
    private readonly citiesService: CitiesService,
    @Inject(CACHE_MANAGER)
    private readonly cache: Cache,
    private readonly forecastStorage: ForecastStorage,
  ) {}

  async getCurrentWeather(cityId: number): Promise<IWeatherData> {
    const { openWeatherId } = await this.citiesService.getCityById(cityId)
    const cachedData: IWeatherData = await this.cache.get(String(openWeatherId));
    
    if(cachedData) {
      return cachedData
    }
    
    const currentWeather: IWeatherData = await this.openWeatherService.getCurrentWeather(openWeatherId);
    await this.cache.set(String(cityId), currentWeather);
  
    return currentWeather;
  }

  async getHourlyWeather(cityId: number): Promise<IForecast> {
    const cachedData: IForecast | void = await this.forecastStorage.getForecast(cityId)

    if(cachedData) {
      return cachedData
    }

    const { openWeatherId } = await this.citiesService.getCityById(cityId)
    const hourlyWeather: IForecast = await this.openWeatherService.getHourlyWeather(openWeatherId);
    await this.forecastStorage.saveForecast(cityId, hourlyWeather);

    return hourlyWeather
  }
}
