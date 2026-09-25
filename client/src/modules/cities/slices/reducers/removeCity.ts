import { ICity } from "../../interfaces/ICity";
import { CitiesReducer } from "../../types/CitiesReducer"

const removeCity: CitiesReducer<ICity> = (state, action) => {
  const cityId = action?.payload?.geonamesId || NaN
  state.cities = state.cities.filter(
    (city: ICity) => city.geonamesId !== cityId
  )
}

export default removeCity;