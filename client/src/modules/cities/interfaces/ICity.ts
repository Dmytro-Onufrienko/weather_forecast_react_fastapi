import { IBaseEntity } from '@common/interfaces/IBaseEntity'

export interface ICity extends IBaseEntity {
  /**
   * GeoNames id, as returned by the Open-Meteo geocoding API. It is also the
   * primary key of the city on the backend, so it is what `cityId` refers to
   * in the /cities and /weather requests.
   */
  geonamesId: number;

  name: string;

  country: string

  countryCode: string;

  state: string;

  longitude: number;

  latitude: number;
}
