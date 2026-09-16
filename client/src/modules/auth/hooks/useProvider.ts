import { userApiSlice } from "@src/modules/user/api/userApiSliceTest";
import { useLocation } from "react-router-dom";
import { IUser } from "@src/modules/user/interfaces/IUser";

export const useProvider = () => {
  const location = useLocation();

  const { isLoading, isFetching } = userApiSlice.endpoints.getUser.useQuery(
    null,
    {
      skip: false,
      refetchOnMountOrArgChange: true,
    }
  );

  const loading = isLoading || isFetching;
  const user = userApiSlice.endpoints.getUser.useQueryState(null, {
    selectFromResult: ({ data }) => data as IUser,
  });

  return { loading, user, location };
};
