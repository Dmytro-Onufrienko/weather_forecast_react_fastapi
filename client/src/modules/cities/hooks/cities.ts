import { useAppDispatch, useAppSelector } from "@src/modules/common/hooks"
import { RootState } from "@src/store"
import { ICity } from "../interfaces/ICity"
import { CitiesModule } from ".."


export const useGetCities = (): ICity[] => {
  return useAppSelector((state: RootState) => state.cities.cities)
}

export const useSetCities = () => {
  const dispatch = useAppDispatch();

  return (cities: ICity[]) => {
    dispatch(CitiesModule.actions.setCities(cities));
  }
}