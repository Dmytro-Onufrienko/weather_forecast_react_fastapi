import { Module } from '@nestjs/common';
import { ForecastController } from './forecast.controller';
import { ForecastService } from './forecast.service';
import { JwtModule } from '@nestjs/jwt';
import { ConfigModule } from '@nestjs/config';
import jwtConfig from 'src/auth/config/jwt.config';
import { OpenWeatherService } from './open-weather.service';
import { HttpModule } from '@nestjs/axios';
import { CitiesModule } from 'src/cities/cities.module';
import { ForecastStorage } from './forecastStorage/forecastStorage';
import { CacheModule } from '@nestjs/cache-manager';
import { DataBaseModule } from 'src/dataBase/dataBase.module';
import { DataBaseService } from 'src/dataBase/dataBase.service';
import { OpenWeatherApi } from './api/OpetnWeatherApi';
import { BaseApi } from 'src/common/api/baseApi';


@Module({
  imports: [
    HttpModule,
    JwtModule.registerAsync(jwtConfig.asProvider()),
    ConfigModule.forFeature(jwtConfig),
    CitiesModule,
    DataBaseModule,
    CacheModule.register({
      ttl: 3600, // 1 hour
      max: 30,
    }),
  ],
  controllers: [ForecastController],
  providers: [ForecastService, OpenWeatherService, ForecastStorage, DataBaseService, OpenWeatherApi, BaseApi],
  
})
export class ForecastModule {}
