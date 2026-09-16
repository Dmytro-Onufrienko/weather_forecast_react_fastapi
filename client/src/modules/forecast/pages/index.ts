import { PAGE_URLS } from '@src/modules/common/constants/PageUrls';
import Forecast from './Forecast';
import { IPages } from '@src/modules/common/interfaces/IPages';

export const pages: IPages = {
  allAllowed: [],
  auth: [
    { path: PAGE_URLS.FORECAST, component: Forecast }
  ],
  noAuth: []
}