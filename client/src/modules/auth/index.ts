import { IModule } from '@common/interfaces/IModule'
import { components } from './components'
import { pages } from './pages'
import { authApiSlice } from './api/authApiSlice'

export const AuthModule: IModule = {
  components,
  pages,
  queries: authApiSlice,
  actions: {}
}