import { IsArray } from "class-validator";
import { BaseDto } from "src/common/dto/BaseDto";
import { IForecast } from "src/forecast/interfaces/IForecast";
import { IWeatherData } from "src/forecast/interfaces/weatherData.interface";

export class HourlyWeatherDto extends BaseDto implements IForecast {
  @IsArray()
  weatherForecast: IWeatherData[];
}