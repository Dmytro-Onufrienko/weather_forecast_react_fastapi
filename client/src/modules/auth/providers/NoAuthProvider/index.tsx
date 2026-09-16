import { Navigate } from "react-router-dom";
import { FC, ReactElement } from "react";
import { PAGE_URLS } from "@src/modules/common/constants/PageUrls";
import { useAppSelector } from "@src/modules/common/hooks";

type NoAuthProviderProps = { children: ReactElement };

const NoAuthProvider: FC<NoAuthProviderProps> = ({ children }) => {
  const user = useAppSelector(state => state.user.user)

  return user ? (
    <Navigate to={PAGE_URLS.FORECAST} />
  ) : (
    children
  );
};

export default NoAuthProvider;
