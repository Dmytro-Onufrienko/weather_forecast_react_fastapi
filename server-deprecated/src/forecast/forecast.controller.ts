import { HourlyWeatherDto } from './dto/outcoming/HourlyWeatherDto';
import { Controller, Get, Param, UseGuards } from '@nestjs/common';
import { ForecastService } from './forecast.service';
import { AccessTokenGuard } from 'src/auth/guard/access-token.guard';
import { CurrentWeatherDto } from './dto/outcoming/CurrentWeatherDto';

@Controller('weather')
export class ForecastController {
  constructor(private readonly forecastService: ForecastService) {}

  @Get('current/:cityId')
  @UseGuards(AccessTokenGuard)
  async getCurrentWeather(@Param('cityId') cityId: number): Promise<CurrentWeatherDto> {
    return this.forecastService.getCurrentWeather(cityId);
  }
  
  @Get('hourly/:cityId')
  @UseGuards(AccessTokenGuard)
  async getHourlyWeather(@Param('cityId') cityId: number): Promise<HourlyWeatherDto> {
    return this.forecastService.getHourlyWeather(cityId);
  }
}
