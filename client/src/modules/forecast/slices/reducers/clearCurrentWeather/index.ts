import { ForecastReducer } from "@src/modules/forecast/types/ForecastReducer"

const clearCurrenWeather: ForecastReducer = (state) => {
  state.currentWeather = undefined
}

export default clearCurrenWeather