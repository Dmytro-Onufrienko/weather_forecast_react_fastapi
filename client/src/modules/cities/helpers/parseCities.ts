import { ICity } from "../interfaces/ICity";
import { AutoCompleteOption } from "../types/AutoCompleteOption";

export const parseCities = (cities: ICity[]) => {
  return cities.reduce(
    (cities: AutoCompleteOption[], city: ICity) => {
      const cityLabel = `${city.name}, ${city.state}, ${city.countryCode}`

      return [
        {
          value: cityLabel,
          cityData: city
        },
        ...cities
      ];
    }, []);
}