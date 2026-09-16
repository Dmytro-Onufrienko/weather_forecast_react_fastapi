import { Navigate } from "react-router-dom";
import { FC, ReactElement } from "react";
import { PAGE_URLS } from "@src/modules/common/constants/PageUrls";
import { useAppSelector } from "@src/modules/common/hooks";

type AuthProviderProps = { children: ReactElement };

const AuthProvider: FC<AuthProviderProps> = ({ children }) => {
  const user = useAppSelector(state => state.user.user)

  return user ? (
    children
  ) : (
    <Navigate to={PAGE_URLS.LOGIN} />
  );
};

export default AuthProvider;
