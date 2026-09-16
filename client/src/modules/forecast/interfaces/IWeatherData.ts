export interface IWeatherData {
  weather: string;
  icon: string;
  temperature: number;
  feelsLike: number;
  humidity: number;
  pressure: number;
  wind: number;
  weatherTime: Date;
  hour: string;
}