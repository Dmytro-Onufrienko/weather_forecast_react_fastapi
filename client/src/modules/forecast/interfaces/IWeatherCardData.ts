import { IWeatherData } from "./IWeatherData";

type NumericField = "temperature" | "feelsLike" | "humidity" | "pressure" | "wind";

/**
 * A row rendered by WeatherCard. Hours the forecast does not cover are filled with
 * placeholders, so the numeric fields may carry a "-" and there is no weather time.
 */
export type IWeatherCardData = Omit<IWeatherData, NumericField | "weatherTime"> & {
  [Field in NumericField]: IWeatherData[Field] | string;
} & { weatherTime?: Date };
