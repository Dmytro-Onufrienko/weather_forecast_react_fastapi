import { IWeatherData } from "@src/modules/forecast/interfaces/IWeatherData";
import { ForecastReducer } from "@src/modules/forecast/types/ForecastReducer";
const extendCurrentWeather: ForecastReducer<Record<number, IWeatherData>> = (state, action) => {
  const newWeather = action?.payload
  state.currentWeather = newWeather ? {...state.currentWeather, ...newWeather} : {...state.currentWeather}
}

export default extendCurrentWeather