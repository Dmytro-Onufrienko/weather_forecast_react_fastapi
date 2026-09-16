import { apiSlice } from "@src/store/baseApiSlice";
import { IForecast } from "../interfaces/IForecast";
import { IWeatherData } from "../interfaces/IWeatherData";
import { REQUEST_URLS } from "@src/modules/common/constants/RequestUrls";

export const forecastApiSlice = apiSlice.injectEndpoints({
  endpoints: builder => ({
    getCurrentWeather: builder.query<IWeatherData, number>({
      query: (cityId: number) => ({
        url: `${REQUEST_URLS.CURRENT_WEATHER}/${cityId}`,
        method: 'GET',
      })
    }),
    getDaylieForecast: builder.query<IForecast, number>({
      query: (cityId: number) => ({
        url: `${REQUEST_URLS.HOURLY_WEATHER}/${cityId}`,
        method: 'GET',
      })
    })

  })
})

export const {
  useGetCurrentWeatherQuery,
  useLazyGetCurrentWeatherQuery,
  useGetDaylieForecastQuery,
  useLazyGetDaylieForecastQuery,
} = forecastApiSlice