import { AuthModule } from "./auth";
import { CitiesModule } from "./cities";
import { CommonModule } from "./common";
import { IComponents } from "./common/interfaces/IComponent";
import { IModule } from "./common/interfaces/IModule";
import { IPages } from "./common/interfaces/IPages";
import { ForecastModule } from "./forecast";
import { UserModule } from "./user";
import { Actions } from "@src/modules/common/interfaces/IActions";

const modules: IModule[] = [
  AuthModule,
  CitiesModule,
  CommonModule,
  ForecastModule,
  UserModule,
]

export const pages: IPages = modules.reduce((pages: IPages, module: IModule) => {
  return {
    auth: [...pages.auth, ...module.pages.auth],
    noAuth: [...pages.noAuth, ...module.pages.noAuth],
    allAllowed: [...pages.allAllowed, ...module.pages.allAllowed],
  }
}, {auth: [], noAuth: [], allAllowed: []})

export const components: IComponents = modules.reduce((components: IComponents, module: IModule) => {
  return {...components, ...module.components}
}, {})

export const actions: Actions = modules.reduce((actions: Actions, module: IModule) => {
  return {...actions, ...module.actions}
}, {})

export const queries = modules.reduce((queries: Record<string, unknown>, module: IModule) => {
  return {...queries, ...module.queries}
}, {} as Record<string, unknown>)
