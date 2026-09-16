import { PayloadAction } from "@reduxjs/toolkit";
import { IUser } from "@user/interfaces/IUser";
import { IUserState } from "@user/interfaces/IUserState";

const setUser = (state: IUserState, action: PayloadAction<IUser>) => {
  state.user = action?.payload
}

export default setUser