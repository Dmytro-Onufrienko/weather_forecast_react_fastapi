import { ActionCreatorWithPayload, ActionCreatorWithoutPayload } from "@reduxjs/toolkit";

export interface IActions {
  [x: string]: (ActionCreatorWithoutPayload<`${string}/${string}`>)// | (ActionCreatorWithPayload<any, `${string}/${string}`>);
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any -- payload type varies per action
type Action = (ActionCreatorWithoutPayload) | (ActionCreatorWithPayload<any, `${string}/${string}`>);

export type Actions = Record<string, Action>