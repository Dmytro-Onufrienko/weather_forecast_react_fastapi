import { Radio, RadioChangeEvent } from "antd";
import styles from "./styles.module.css";
import { ICity } from "@cities/interfaces/ICity";
import { FC, useEffect, useState } from "react";
import { useGetCurrentCity, useSetCurrentCity } from "@cities/hooks/city";
import CityListItem from "../CityListItem";

type CitiesListProps = { cities: ICity[]; onCityChange?: () => void };

const CitiesRadioGroup: FC<CitiesListProps> = ({ cities, onCityChange }) => {
  const currentCity: ICity | null = useGetCurrentCity();
  const [radioElements, setRadioElement] = useState<JSX.Element[]>([]);
  const setCurrentCity = useSetCurrentCity();
  const [value, setValue] = useState<number>(0);

  const checkIfCurrentCityInFavorites = () => {
    const newValue: number = cities.reduce((acc, city, index) => {
      return city.geonamesId === currentCity?.geonamesId ? index : acc;
    }, NaN);
    setValue(newValue);
  };

  useEffect(() => {
    checkIfCurrentCityInFavorites();
  }, [currentCity]);

  useEffect(() => {
    const cityElements: JSX.Element[] = cities.map(
      (city: ICity, index: number) => <CityListItem city={city} index={index} />
    );
    setRadioElement(cityElements);
    checkIfCurrentCityInFavorites();
  }, [cities]);

  const onChange = (value: number) => {
    const city: ICity = cities[value];
    setCurrentCity(city);
    setValue(value);
    onCityChange && onCityChange();
  };

  return (
    <Radio.Group
      className={styles.radioList}
      buttonStyle="solid"
      onChange={(event: RadioChangeEvent) => onChange(event.target.value)}
      value={value}
    >
      {...radioElements}
    </Radio.Group>
  );
};

export default CitiesRadioGroup;
