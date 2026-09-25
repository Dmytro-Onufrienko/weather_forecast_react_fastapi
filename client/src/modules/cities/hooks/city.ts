import { useAppDispatch, useAppSelector } from "@src/modules/common/hooks";
import { CitiesModule } from "..";
import { ICity } from "../interfaces/ICity";
import { useAddCityMutation, useRemoveCityMutation } from "../api/citiesApi";
import { RootState } from "@src/store";


export const useAddCity = () => {
  const [addCity] = useAddCityMutation();
  const dispatch = useAppDispatch();

  return (city: ICity) => {
    addCity(city.geonamesId)
    dispatch(CitiesModule.actions.addCity(city));
  }
}

export const useGetCurrentCity = (): ICity | null => {
  return useAppSelector((state: RootState) => state.cities.currentCity)
}

export const useSetCurrentCity = () => {
  const dispatch = useAppDispatch();

  return (city: ICity) => {
    dispatch(CitiesModule.actions.setCurrentCity(city));
  }
}

export const useRemoveCity = () => {
  const [removeCityQuery] = useRemoveCityMutation();
  const dispatch = useAppDispatch();

  return (city: ICity) => {
    removeCityQuery(city.geonamesId);
    dispatch(CitiesModule.actions.removeCity(city));
  }
}