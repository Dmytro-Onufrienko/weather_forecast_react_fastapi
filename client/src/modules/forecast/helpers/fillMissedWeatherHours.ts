import { IWeatherData } from "../interfaces/IWeatherData";
import { IWeatherCardData } from "../interfaces/IWeatherCardData";

const hours = [
  "00:00",
  "03:00",
  "06:00",
  "09:00",
  "12:00",
  "15:00",
  "18:00",
  "21:00",
];

const placeholder = {
  weather: "-",
  icon: "-",
  temperature: "-",
  feelsLike: "-",
  humidity: "-",
  pressure: "-",
  wind: "-",
};

export const fillMissedWeatherHours = (arr: IWeatherData[]): IWeatherCardData[] => {
  const hourlyData = arr.reduce((acc: Record<string, IWeatherData>, entry: IWeatherData) => {
    return {...acc, [entry.hour]: entry}
  }, {})

  const sortedHourlyData: IWeatherCardData[] = hours.map((hour) => {
    return hourlyData[hour] ? hourlyData[hour] : {...placeholder, hour: hour};
  });

  return sortedHourlyData
};
