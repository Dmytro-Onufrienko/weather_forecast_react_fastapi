import { IForecastState } from "../interfaces/IForecastState";

export type ForecastReducer<Payload = undefined> = (state: IForecastState, action?: {payload: Payload, type: string}) => void