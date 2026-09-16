import { ICity } from "@src/modules/cities/interfaces/ICity";
import { UserReducer } from "@user/types/UserReducer";

const updateUserCities: UserReducer<ICity[]> = (state, action) => {
  if(state.user && action?.payload) {
    state.user.cities = action.payload
  }
}

export default updateUserCities