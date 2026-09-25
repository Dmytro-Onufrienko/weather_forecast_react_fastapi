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
      <div className={styles.welcome}>
        <h1 className={styles.welcomeTitle}>Start with a city</h1>
        <p className={styles.welcomeText}>
          Search above to see today&apos;s weather and the next three days.
        </p>
      </div>
    </div>
  );
};

export default WeatherContainer;
