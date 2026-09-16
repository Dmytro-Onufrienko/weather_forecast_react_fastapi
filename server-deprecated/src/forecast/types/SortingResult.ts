import { SortedForecast } from "./SortedForecast";

export type SortingResult = {
  sortedForecast: SortedForecast;
  currentDay: Date;
  daysCounter: number;
};