import { Slice, SliceCaseReducers, createSlice } from '@reduxjs/toolkit';
import { Actions } from '@src/modules/common/interfaces/IActions';
import { ICityState } from '../interfaces/ICityState';
import setCitiesReducer from './reducers/setCities'
import addCityReducer from './reducers/addCity'
import removeCitiesReducer from './reducers/removeCity'
import setCurrentCityReducer from './reducers/setCurrentCity'


const citiesInitState: ICityState  = { cities: [], currentCity: null }

const citiesSlice: Slice<
  ICityState,
  SliceCaseReducers<ICityState>,
  string
> = createSlice({
  name: 'cities',
  initialState: citiesInitState,
  reducers: {
    setCities: setCitiesReducer,
    addCity: addCityReducer,
    removeCity: removeCitiesReducer,
    setCurrentCity: setCurrentCityReducer,
  }
})

export const actions: Actions = {...citiesSlice.actions}
export const citiesReducer = citiesSlice.reducer