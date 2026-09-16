import { format } from "date-fns";
import { IWeatherData } from "../interfaces/IWeatherData";


type Acc = {
  sortedForecast: Record<string, IWeatherData[]>,
  currentDay: Date,
  daysCounter: number,
}

export const getDaylieSortedForecast = (hourlyForecast: IWeatherData[]): Record<string, IWeatherData[]> => {
  const { sortedForecast } = hourlyForecast.reduce(
    (
      acc: Acc,
      forecast: IWeatherData,
    ) => {
      const { weatherTime } = forecast;
      const isNextDay: boolean = new Date(acc.currentDay).getDate() !== new Date(weatherTime).getDate();
      const currentDay: Date = isNextDay ? weatherTime : acc.currentDay;
      const daysCounter: number = isNextDay ? acc.daysCounter + 1 : acc.daysCounter;
      const shortedCurrentDay: string = format(new Date(currentDay), "iii");

      if (daysCounter >= 4) {
        return { currentDay, daysCounter, sortedForecast: acc.sortedForecast };
      }

      const forecastHour = format(new Date(forecast.weatherTime), 'HH:mm')
      
      const sortedForecast = {
        ...acc.sortedForecast,
        [shortedCurrentDay]: [
          ...(acc.sortedForecast[shortedCurrentDay] || []),
          {...forecast, hour: forecastHour},
        ],
      };



      return { sortedForecast, currentDay, daysCounter };
    },
    {
      sortedForecast: {},
      currentDay: new Date(),
      daysCounter: 0,
    }
  );

  return sortedForecast;
};
