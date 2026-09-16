import updateUserCitiesReducer from '@src/modules/user/slices/reducers/updateUser';
import { Slice, SliceCaseReducers, createSlice } from "@reduxjs/toolkit";
import { IUserState } from "../interfaces/IUserState";
import setUserReducer from './reducers/setUser'
import clearUserReducer from './reducers/clearUser'
import { Actions } from "@src/modules/common/interfaces/IActions";


const userInitState: IUserState = { user: undefined };

const userSlice: Slice<
  IUserState, 
  SliceCaseReducers<IUserState>, 
  string
> = createSlice({
  name: 'user',
  initialState: userInitState,
  reducers: {
    setUser: setUserReducer,
    clearUser: clearUserReducer,
    updateUserCities: updateUserCitiesReducer
  }
})

export const actions: Actions = {...userSlice.actions};
export const userReducer = userSlice.reducer