import { FC } from "react";

// eslint-disable-next-line @typescript-eslint/no-explicit-any -- any props shape is accepted here
export type Component = (() => JSX.Element) | FC | FC<any>

export interface IComponents {
  [component: string]: Component
}