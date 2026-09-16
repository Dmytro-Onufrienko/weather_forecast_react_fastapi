import { BaseApi } from "src/common/api/baseApi";
import { IOpenWeatherResponse, IResponseWeatherData } from "../interfaces/openWeatherResponse.interface";
import { Inject, Injectable } from "@nestjs/common";

@Injectable()
export class OpenWeatherApi {
  constructor(
    @Inject(BaseApi)
    private readonly baseApi: BaseApi
  ) {}

  async getCurrentWeather(cityId: number) {
    return await this.openWeatherBaseRequest<IResponseWeatherData>('weather', {
      units: 'metric',
      id: String(cityId),
    })
  }

  async getHourlyWeather(cityId: number) {
    return await this.openWeatherBaseRequest<IOpenWeatherResponse>('forecast', {
      units: 'metric',
      id: String(cityId),
    })
  }

  private async openWeatherBaseRequest<T>(uri: string, params: Record<string, string>) {
    return await this.baseApi.get<T>(`${process.env.OPEN_WEATHER_API_LINK}/${uri}`, {
      ...params,
      appid: process.env.OPEN_WEATHER_API_KEY
    })
  }
}