import { FC } from "react";
import { PAGE_URLS } from "../constants/PageUrls";

export interface IPage {
  path: PAGE_URLS;
  component: FC;
}

export interface IPages {
  auth: IPage[];
  noAuth: IPage[];
  allAllowed: IPage[];
}