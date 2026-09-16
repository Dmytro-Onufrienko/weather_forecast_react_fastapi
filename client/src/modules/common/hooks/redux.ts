import { useSelector } from "react-redux";
import { AppDispatch, RootState } from "@src/store";
import { TypedUseSelectorHook, useDispatch } from "react-redux";
import { useMemo } from "react";
import { bindActionCreators } from "@reduxjs/toolkit";
import { actions } from "@src/modules";
import { Actions } from "@src/modules/common/interfaces/IActions";

export const useAppDispatch = () => useDispatch<AppDispatch>();
export const useAppSelector: TypedUseSelectorHook<RootState> = useSelector;

export const useActions = (): Actions => {
  const dispatch = useAppDispatch()

  return useMemo(() => bindActionCreators(actions, dispatch), [dispatch])
}