import { IModule } from "@common/interfaces/IModule";
import { forecastApiSlice } from "./api/forecastApiSlice";
import { pages } from "./pages";
import { components } from "./components";
import { actions } from "./slices/forecastSlice";

export const ForecastModule: IModule = {
  pages,
  components,
  actions,
  queries: forecastApiSlice,
}