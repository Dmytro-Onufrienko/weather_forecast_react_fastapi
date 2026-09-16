import { apiSlice } from "@src/store/baseApiSlice";
import { ICity } from "../interfaces/ICity";
import { REQUEST_URLS } from "@src/modules/common/constants/RequestUrls";

export const citiesApiSlice = apiSlice.injectEndpoints({
  endpoints: (builder) => ({
    getUserCities: builder.query<ICity[], void>({
      query: () => ({
        url: REQUEST_URLS.USER_CITIES,
        method: 'GET',
      }),
    }),
    findCity: builder.query<ICity[], string>({
      query: (namePrefix: string) => ({
        url: `${REQUEST_URLS.FIND_CITY}${namePrefix}`,
        method: 'GET',
      }),
    }),
    addCity: builder.mutation<number, number>({
      query: (cityId: number) => ({
        url: REQUEST_URLS.ADD_CITY,
        method: 'POST',
        body: {
          cityId
        }
      })
    }),
    removeCity: builder.mutation<void, number>({
      query: (cityId: number) => ({
        url: REQUEST_URLS.REMOVE_CITY,
        method: 'PUT',
        body: {
          cityId
        }
      })
    }),
  })
})

export const {
  useGetUserCitiesQuery,
  useFindCityQuery,
  useLazyFindCityQuery,
  useAddCityMutation,
  useRemoveCityMutation
} = citiesApiSlice