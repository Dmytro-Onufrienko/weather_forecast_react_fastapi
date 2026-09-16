import LoadingSpiner from "@src/modules/common/components/LoadingSpiner";
import { userApiSlice } from "../api/userApiSliceTest";
import { IUser } from "../interfaces/IUser";


type UserMiddlewareProps = {
  children: React.ReactElement;
};

const UserMiddleware: React.FC<UserMiddlewareProps> = ({ children }) => {

  const { isLoading, isFetching } = userApiSlice.endpoints.getUser.useQuery(
    null,
    {
      skip: false,
      refetchOnMountOrArgChange: true,
    }
  );

  userApiSlice.endpoints.getUser.useQueryState(null, {
    selectFromResult: ({ data }) => data as IUser,
  });

  if (isLoading || isFetching) {
    return <LoadingSpiner />;
  }

  return children;
};

export default UserMiddleware;
