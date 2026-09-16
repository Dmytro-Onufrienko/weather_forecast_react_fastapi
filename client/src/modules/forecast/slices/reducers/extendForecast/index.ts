import { IForecastResponse } from "@src/modules/forecast/interfaces/IForecastResponse";
import { ForecastReducer } from "@src/modules/forecast/types/ForecastReducer";
const setForecast: ForecastReducer<IForecastResponse> = (state, action) => {
  const newForecast = action?.payload
  state.forecast = newForecast ? {...state.forecast, ...newForecast} : {...state.forecast}
}

export default setForecast