import { IBaseEntity } from '@common/interfaces/IBaseEntity'

export interface ICity extends Partial<IBaseEntity> {
  /**
   * GeoNames id, as returned by the Open-Meteo geocoding API. It is also the
   * primary key of the city on the backend, so it is what `cityId` refers to
   * in the /cities and /weather requests.
   */
  geonamesId: number;

  name: string;

  country: string

  countryCode: string;

  /** Open-Meteo has no region for some places. */
  state: string | null;

  longitude: number;

  latitude: number;
}
