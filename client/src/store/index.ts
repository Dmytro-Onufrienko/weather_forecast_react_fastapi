import { configureStore } from "@reduxjs/toolkit";
import { apiSlice } from "./baseApiSlice";
import { userReducer } from "@src/modules/user/slices/userSlice";
import { forecastReducer } from "@src/modules/forecast/slices/forecastSlice";
import { citiesReducer } from "@src/modules/cities/slices/citiesSlice";

// Every feature API is injected into the single `apiSlice`, so importing these
// modules registers their endpoints before the store is created. The slice itself
// is added to the store only once, below.
import "@src/modules/user/api/userApiSliceTest";
import "@src/modules/auth/api/authApiSlice";
import "@src/modules/forecast/api/forecastApiSlice";
import "@src/modules/cities/api/citiesApi";

export const store = configureStore({
  reducer: {
    user: userReducer,
    forecast: forecastReducer,
    cities: citiesReducer,
    [apiSlice.reducerPath]: apiSlice.reducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({ serializableCheck: false }).concat(apiSlice.middleware),
})

export type Store = ReturnType<typeof configureStore>;
export type RootState = ReturnType<typeof store.getState>
export type AppDispatch = typeof store.dispatch
