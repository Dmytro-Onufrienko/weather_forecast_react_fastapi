import { IsDate, IsInt } from "class-validator";

export class BaseDto {
  @IsInt()
  id: number

  @IsDate()
  createdAt: Date;

  @IsDate()
  updatedAt: Date | string;
}