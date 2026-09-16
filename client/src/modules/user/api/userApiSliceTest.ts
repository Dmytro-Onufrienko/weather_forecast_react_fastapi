import { apiSlice } from "@src/store/baseApiSlice";
import { IUser } from "../interfaces/IUser";
import { actions } from "../slices/userSlice";
import { REQUEST_URLS } from "@src/modules/common/constants/RequestUrls";
import { API_TAGS } from "@src/modules/common/constants/ApiTags";

export const userApiSlice = apiSlice.injectEndpoints({
  endpoints: builder => ({
    getUser: builder.query<IUser, void | null>({
      query: () => {
        return {
          url: REQUEST_URLS.USER,
          credentials: "include",
        };
      },
      providesTags: () => [API_TAGS.USER],
      transformResponse: (result: IUser) => result,
      onQueryStarted: async (_, { dispatch, queryFulfilled }) => {
        try {
          const { data } = await queryFulfilled;
          dispatch(actions.setUser(data));
        } catch {
          // An unauthenticated user is expected here; the base query handles the redirect.
        }
      },
    }),
  })
})

export const {
  useGetUserQuery,
  useLazyGetUserQuery
} = userApiSlice