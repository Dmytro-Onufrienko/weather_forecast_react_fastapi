import { UserModule } from "@src/modules/user";
import { useAppDispatch } from ".";
import { CitiesModule } from "@src/modules/cities";
import { ForecastModule } from "@src/modules/forecast";

export const useClearState = (): () => void => {
  const dispatch = useAppDispatch()
  return () => {
    dispatch(UserModule.actions.setUser(null));
    dispatch(CitiesModule.actions.setCities([]));
    dispatch(CitiesModule.actions.setCurrentCity(null));
    dispatch(ForecastModule.actions.clearForecast(null));
    dispatch(ForecastModule.actions.clearCurrentWeather(null));
  }
}