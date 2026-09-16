import { UserReducer } from "../../types/UserReducer";

const clearUser: UserReducer = (state) => {
  state.user = undefined
}

export default clearUser;