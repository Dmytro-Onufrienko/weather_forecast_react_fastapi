import { PAGE_URLS } from '../constants/PageUrls';
import { IPages } from '../interfaces/IPages';
import { Dashboard } from './Dashboard';
import Error from './Error';
import NotFound from './NotFound';

export const pages: IPages = {
  allAllowed: [
    { path: PAGE_URLS.DASHBOARD, component: Dashboard },
    { path: PAGE_URLS.ERROR, component: Error },
    { path: PAGE_URLS.NOT_FOUND, component: NotFound },
  ],
  auth: [],
  noAuth: []
}