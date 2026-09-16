import { IsDate, IsNumber, IsString, Max, Min } from 'class-validator';
import { IWeatherData } from 'src/forecast/interfaces/weatherData.interface';

export class CurrentWeatherDto implements IWeatherData {
  @IsString()
  weather: string;

  @IsString()
  icon: string;

  @IsNumber()
  @Min(-50)
  @Max(50)
  temperature: number;

  @IsNumber()
  @Min(-50)
  @Max(50)
  feelsLike: number;

  @IsNumber()
  @Min(0)
  @Max(100)
  humidity: number;

  @IsNumber()
  pressure: number;

  @IsNumber()
  wind: number;

  @IsDate()
  weatherTime: Date;
}