import { actions } from './slices/userSlice'
import { userApiSlice } from "./api/userApiSliceTest";
import { IModule } from '../common/interfaces/IModule'

export const UserModule: IModule = {
  components: {},
  pages: {
    allAllowed: [],
    auth: [],
    noAuth: []
  },
  actions,
  queries: userApiSlice
}
