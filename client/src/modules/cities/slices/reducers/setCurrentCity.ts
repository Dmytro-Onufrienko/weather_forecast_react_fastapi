import { ICity } from "../../interfaces/ICity";
import { CitiesReducer } from "../../types/CitiesReducer"

const setCurrentCity: CitiesReducer<ICity> = (state, action?) => {
  state.currentCity = action?.payload ? action.payload : state.cities[0]
}

export default setCurrentCity;