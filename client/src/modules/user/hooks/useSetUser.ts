import { useAppDispatch } from "@src/modules/common/hooks";
import { UserModule } from "..";
import { IUser } from "../interfaces/IUser";

export const useSetUser = () => {
  const dispatch = useAppDispatch();

  return (user: IUser) => {
    dispatch(UserModule.actions.setUser(user));
  }
}