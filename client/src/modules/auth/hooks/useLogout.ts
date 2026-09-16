import { useNavigate } from "react-router-dom";
import { useLogoutRequestMutation } from "../api/authApiSlice";
import { useClearState } from "@src/modules/common/hooks/useClearState";
import { PAGE_URLS } from "@src/modules/common/constants/PageUrls";

export const useLogout = () => {
  const clearState = useClearState()
  const navigate = useNavigate();
  const [signOutRequest] = useLogoutRequestMutation();

  return async () => {
    await signOutRequest().unwrap()
    clearState()
    navigate(PAGE_URLS.LOGIN)
  }
}