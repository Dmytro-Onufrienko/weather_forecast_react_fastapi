import {
  Inject,
  Injectable,
  OnApplicationBootstrap,
  OnApplicationShutdown,
} from '@nestjs/common';
import { Redis } from 'ioredis';
import { IForecast } from '../interfaces/IForecast';
import { DataBaseService } from 'src/dataBase/dataBase.service'
import { ConfigService } from '@nestjs/config';

@Injectable()
export class ForecastStorage implements OnApplicationBootstrap, OnApplicationShutdown {
  private redisClient: Redis;

  constructor(
    @Inject(DataBaseService)
    private readonly dataBaseService: DataBaseService,
    private configService: ConfigService,
  ) {}

  onApplicationBootstrap() {
    this.redisClient = this.dataBaseService.connectRedis();
  }
  onApplicationShutdown(signal?: string) {
    this.redisClient.quit();
  }

  async saveForecast(cityId: number, forecast: IForecast): Promise<void> {
    const forecastString = JSON.stringify(forecast);
    const expirationInSeconds = this.configService.get('TREE_HOURS_IN_MILISECONDS') / 1000;
    await this.redisClient.set(this.getKey(cityId), forecastString);
    await this.redisClient.expire(this.getKey(cityId), expirationInSeconds);
  }

  async getForecast(cityId: number): Promise<IForecast | void> {
    const storedForecast: string = await this.redisClient.get(this.getKey(cityId));
    const parsedForecast: IForecast = JSON.parse(storedForecast);

    return storedForecast ? parsedForecast : null;
  }

  private getKey(cityId: number): string {
    return `city-${cityId}`;
  }
}
