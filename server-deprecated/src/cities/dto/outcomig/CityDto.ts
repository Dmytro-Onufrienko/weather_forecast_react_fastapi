import { IsNumber, IsNumberString, IsString } from "class-validator";
import { ICity } from "src/cities/interfaces/ICity";
import { BaseDto } from "src/common/dto/BaseDto";

export class CityDto extends BaseDto implements ICity {
  @IsNumber()
  openWeatherId: number

  @IsString()
  name: string;

  @IsString()
  country: string

  @IsString()
  countryCode: string

  @IsString()
  state: string;

  @IsNumberString()
  longitude: string;

  @IsNumberString()
  latitude: string;
}