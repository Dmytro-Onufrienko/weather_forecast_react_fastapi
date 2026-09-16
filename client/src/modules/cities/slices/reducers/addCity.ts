import { ICity } from "../../interfaces/ICity";
import { CitiesReducer } from "../../types/CitiesReducer"

const addCity: CitiesReducer<ICity> = (state, action) => {
  if (action?.payload) {
    state.cities = [...state.cities, action.payload, ]
  }
}

export default addCity;