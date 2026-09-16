import { FC, useCallback, useEffect, useState } from "react";
import { AutoComplete } from "antd";
import { useLazyFindCityQuery } from "@cities/api/citiesApi";
import styles from "./styles.module.css";
import { AutoCompleteOption } from "../../types/AutoCompleteOption";
import { parseCities } from "../../helpers/parseCities";
import { useSetCurrentCity } from "../../hooks/city";
import debounce from "lodash.debounce";


const CitySearchForm: FC = () => {
  const setCurrentCity = useSetCurrentCity();
  const [cityPrefix, setCityPrefix] = useState<string>("");
  const [loading, setLoading] = useState<boolean>(false);
  const [foundedCities, setFoundedCities] = useState<AutoCompleteOption[]>([]);
  const [findCity, { data: findCitiesResult }] = useLazyFindCityQuery();
  const [request, setRequest] =
    useState<ReturnType<ReturnType<typeof useLazyFindCityQuery>[0]>>();

  const debouncedSearch = useCallback(
    debounce((prefix: string) => {
      setRequest(() => findCity(prefix));
    }, 800),
    []
  );

  useEffect(() => {
    const parsedCities: AutoCompleteOption[] = parseCities(
      findCitiesResult || []
    );
    setFoundedCities(parsedCities);
    setLoading(false);
  }, [findCitiesResult]);

  const onSearch = (prefix: string) => {
    request?.abort();
    setLoading(true);
    setCityPrefix(prefix);
    debouncedSearch(prefix);
  };

  const onSelect = (cityLabel: string) => {
    const selectedCity = foundedCities.find((city) => city.value === cityLabel);
    if (!selectedCity) {
      return;
    }

    setCityPrefix(cityLabel);
    setCurrentCity(selectedCity.cityData);
  };

  const placeholder = [
    {
      value: "Loading...",
    },
  ] as AutoCompleteOption[];

  return (
    <AutoComplete
      allowClear
      className={styles.search}
      options={loading ? placeholder : foundedCities}
      placeholder="Search city..."
      value={cityPrefix}
      onSearch={onSearch}
      onSelect={onSelect}
    />
  );
};

export default CitySearchForm;
