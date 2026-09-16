import { IUserState } from "../interfaces/IUserState";

export type UserReducer<Payload = undefined> = (state: IUserState, action?: {payload?: Payload, type: string}) => void