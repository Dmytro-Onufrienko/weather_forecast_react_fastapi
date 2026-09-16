import { ICityState } from "../interfaces/ICityState";

export type CitiesReducer<Payload = undefined> = (state: ICityState, action?: {payload?: Payload, type: string}) => void