import { Api, BaseQueryFn, EndpointDefinitions } from "@reduxjs/toolkit/dist/query";
import { Actions } from "./IActions";
import { IComponents } from "./IComponent";
import { IPages } from "./IPages";

export interface IModule {
  pages: IPages;
  components: IComponents;
  actions: Actions;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any -- RTK Query's enhancer generic slot
  queries: Api<BaseQueryFn, EndpointDefinitions, string, string, any>;
}