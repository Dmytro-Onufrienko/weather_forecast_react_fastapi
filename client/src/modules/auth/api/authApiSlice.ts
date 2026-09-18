import { apiSlice } from "@src/store/baseApiSlice";
import { Credentials } from "@src/modules/common/types/Credentials";
import { REQUEST_URLS } from "@src/modules/common/constants/RequestUrls";
import { API_TAGS } from "@src/modules/common/constants/ApiTags";
import { userApiSlice } from "@src/modules/user/api/userApiSliceTest";

export const authApiSlice = apiSlice.injectEndpoints({
  endpoints: builder => ({
    loginRequest: builder.query<void, Credentials>({
      query: (credentials: Credentials) => ({
        url: REQUEST_URLS.LOGIN,
        method: "POST",
        body: credentials,
      }),
      onQueryStarted: async (_, { dispatch, queryFulfilled }) => {
        await queryFulfilled;
        dispatch(userApiSlice.endpoints.getUser.initiate(undefined, { subscribe: false }));
      },
    }),
    registerRequest: builder.mutation<void, Credentials>({
      query: (credentials: Credentials) => ({
        url: REQUEST_URLS.USER,
        method: "POST",
        body: credentials,
      }),
    }),
    logoutRequest: builder.mutation<void, void>({
      query: () => ({
        url: REQUEST_URLS.LOGOUT,
        method: 'POST',
        credentials: 'include',
      }),
      invalidatesTags: () => [API_TAGS.USER],
      onQueryStarted: async (_, { dispatch, queryFulfilled }) => {
        try {
          await queryFulfilled;
          dispatch(apiSlice.util.resetApiState());
        } catch(e: any) {
          throw new Error(e)
        }
      }
    })
  }),
});

export const {
  useLazyLoginRequestQuery,
  useRegisterRequestMutation,
  useLogoutRequestMutation,
} = authApiSlice
