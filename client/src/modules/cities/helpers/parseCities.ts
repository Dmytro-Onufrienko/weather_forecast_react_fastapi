import { ICity } from "../interfaces/ICity";
import { AutoCompleteOption } from "../types/AutoCompleteOption";

export const parseCities = (cities: ICity[]) => {
  return cities.reduce(
    (cities: AutoCompleteOption[], city: ICity) => {
      // A city without a region must not render as "Name, null, UA".
      const cityLabel = [city.name, city.state, city.countryCode].filter(Boolean).join(', ')

      return [
        {
          value: cityLabel,
          cityData: city
        },
        ...cities
      ];
    }, []);
}