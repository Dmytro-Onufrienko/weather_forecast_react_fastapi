import styles from "./styles.module.css";
import CurrentWeatherCard from "../CurrentWeatherCard";
import HourlyWeather from "../HourlyWeather";
import { useGetUserCitiesQuery } from "@src/modules/cities/api/citiesApi";
import { useSetCities } from "@src/modules/cities/hooks/cities";
import {
  useGetCurrentCity,
  useSetCurrentCity,
} from "@src/modules/cities/hooks/city";
import { FC, useEffect } from "react";
import { Card } from "antd";

const WeatherContainer: FC = () => {
  const { data: cities } = useGetUserCitiesQuery();
  const setCities = useSetCities();
  const setCurrentCity = useSetCurrentCity();
  const currentCity = useGetCurrentCity();

  useEffect(() => {
    if (cities && cities?.length > 0) {
      setCities(cities);
      setCurrentCity(cities[0]);
    }
  }, [cities]);

  return currentCity ? (
    <div className={styles.container}>
      {currentCity && <>
        <CurrentWeatherCard city={currentCity} />
        <HourlyWeather city={currentCity} />
      </>}
    </div>
  ) : (
    <div className={styles.noCity}>
      <Card>
        <h1>Welcome</h1>
        <p>Search for city))</p>
      </Card>
    </div>
  );
};

export default WeatherContainer;
