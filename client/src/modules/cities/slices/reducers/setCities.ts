import { CitiesReducer } from "../../types/CitiesReducer";

const setCities: CitiesReducer = (state, action) => {
  state.cities = action?.payload || []
}

export default setCities;