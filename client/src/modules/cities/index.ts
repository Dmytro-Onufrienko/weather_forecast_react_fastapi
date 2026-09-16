import { IModule } from '../common/interfaces/IModule';
import { citiesApiSlice } from './api/citiesApi';
import { components } from './components';
import { actions } from './slices/citiesSlice'

export const CitiesModule: IModule = {
  actions,
  components,
  pages: {
    allAllowed: [],
    auth: [],
    noAuth: []
  },
  queries: citiesApiSlice,
}