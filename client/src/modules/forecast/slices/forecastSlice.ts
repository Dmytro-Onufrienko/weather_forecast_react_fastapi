import { Actions } from '@src/modules/common/interfaces/IActions';
import { Slice, SliceCaseReducers, createSlice } from '@reduxjs/toolkit';
import { IForecastState } from '../interfaces/IForecastState';
import setForecastReducer from './reducers/extendForecast'
import clearForecastReducer from './reducers/clearForecast'
import setCurrentWeatherReducer from './reducers/extanedCurrentWeather'
import clearCurrentWeatherReducer from './reducers/clearCurrentWeather'


const forecastInitState: IForecastState = { forecast: undefined, currentWeather: undefined }

const forecastSlice: Slice<
  IForecastState,
  SliceCaseReducers<IForecastState>,
  string
> = createSlice({
  name: 'forecast',
  initialState: forecastInitState,
  reducers: {
    setForecast: setForecastReducer,
    setCurrentWeather: setCurrentWeatherReducer,
    clearForecast: clearForecastReducer,
    clearCurrentWeather: clearCurrentWeatherReducer,
  }
})

export const actions: Actions = {...forecastSlice.actions}
export const forecastReducer = forecastSlice.reducer
