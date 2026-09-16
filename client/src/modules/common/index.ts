export * as components from "./components";
export * as hooks from "./hooks";

import { components } from "./components";
import { IModule } from "./interfaces/IModule";
import { pages } from "./pages";

export const CommonModule: IModule = {
  pages,
  components,
  actions: {},
  queries: {},
}