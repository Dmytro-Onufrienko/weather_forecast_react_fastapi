import { PAGE_URLS } from "@src/modules/common/constants/PageUrls";
import { Login } from "./Login";
import { Register } from "./Register";
import { IPages } from '@src/modules/common/interfaces/IPages';

export const pages: IPages = {
  allAllowed: [],
  auth: [],
  noAuth: [
    { path: PAGE_URLS.LOGIN, component: Login },
    { path: PAGE_URLS.REGISTER, component: Register }
  ]
}
