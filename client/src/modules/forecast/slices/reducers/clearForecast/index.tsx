import { ForecastReducer } from "@src/modules/forecast/types/ForecastReducer";

const clearForecast: ForecastReducer = (state) => {
  state.forecast = undefined
}

export default clearForecast