import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import type {
  BaseQueryFn,
  FetchArgs,
  FetchBaseQueryError,
} from "@reduxjs/toolkit/query";
import { ENV } from "@src/ENV";
import { actions } from "@src/modules/user/slices/userSlice";
import { Mutex } from 'async-mutex'
import { API_TAGS } from "@src/modules/common/constants/ApiTags";
import { PAGE_URLS } from "@src/modules/common/constants/PageUrls";

const mutex = new Mutex()

// Full-page redirects bypass the router, so its basename must be added by hand.
const withBase = (path: string): string =>
  import.meta.env.BASE_URL.replace(/\/$/, "") + path;

const baseQuery = fetchBaseQuery({
  baseUrl: ENV.VITE_BASE_URL,
  credentials: "include",
});

/**
 * The backend reports errors either as a plain HTTP status (FastAPI: `{ detail }`)
 * or in the body (Nest: `{ statusCode, message }`), so both are read here.
 */
type ApiErrorBody = { statusCode?: number; message?: string; detail?: string };

const getErrorStatus = (error?: FetchBaseQueryError): number | undefined => {
  if (!error) {
    return undefined;
  }

  if (typeof error.status === "number") {
    return error.status;
  }

  return (error.data as ApiErrorBody | undefined)?.statusCode;
};

const getErrorMessage = (error?: FetchBaseQueryError): string | undefined => {
  const body = error?.data as ApiErrorBody | string | undefined;

  if (typeof body === "string") {
    return body;
  }

  return body?.message ?? body?.detail;
};

const reauth: BaseQueryFn<
  string | FetchArgs,
  unknown,
  FetchBaseQueryError
> = async (args, api, extraOptions) => {
  const refreshResult = await baseQuery(
    { url: "/auth/refresh-token", method: "POST" },
    api,
    extraOptions
  );
  const responseIsValid: boolean = refreshResult.meta?.response?.status === 200;
  mutex.release();

  if (!responseIsValid) {
    const link = window.location.href; 
    api.dispatch(actions.clearUser(null))

    if(!link.endsWith(PAGE_URLS.LOGIN)) {
      window.location.href = withBase(PAGE_URLS.LOGIN)
    }

    return await baseQuery({ url: "/auth/logout", method: "POST" }, api, {
      method: "POST",
    })
  }

  return  await baseQuery(args, api, extraOptions)
};

const baseQueryWithReauth: BaseQueryFn<
  string | FetchArgs,
  unknown,
  FetchBaseQueryError
> = async (args, api, extraOptions) => {
  await mutex.waitForUnlock()
  const result = await baseQuery(args, api, extraOptions);
  const status: number | undefined = getErrorStatus(result.error);
  const isLoginError: boolean =
    getErrorMessage(result.error) === "Email or password are incorrect!";
  const isServerError: boolean = status !== undefined && status >= 500 && status < 600;

  if (status === 401 && !isLoginError) {
    await mutex.acquire()
    return await reauth(args, api, extraOptions);
  }

  if (isServerError && !window.location.href.endsWith(PAGE_URLS.ERROR)) {
    window.location.href = withBase(PAGE_URLS.ERROR);
  }

  return result;
};

export const apiSlice = createApi({
  baseQuery: baseQueryWithReauth,
  tagTypes: [
    API_TAGS.USER
  ],
  endpoints: () => ({}),
});
