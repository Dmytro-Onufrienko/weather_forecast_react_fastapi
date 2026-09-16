import { IWeatherData } from "@forecast/interfaces/IWeatherData";
import { IWeatherCardData } from "@forecast/interfaces/IWeatherCardData";
import WeatherCard from "../WeatherCard";
import { fillMissedWeatherHours } from "@forecast/helpers/fillMissedWeatherHours";
import styles from "./styles.module.css";
import WeatherIcons from "../WeatherCard/WeatherIcons";
import { FC } from "react";

type CardsListProps = { currentWeather: IWeatherData[] };

const CardsList: FC<CardsListProps> = ({ currentWeather }) => {
  const weatherToMap =
    currentWeather.length !== 8
      ? fillMissedWeatherHours(currentWeather)
      : currentWeather;
  const weatherCards: JSX.Element[] = weatherToMap.map(
    (weatherData: IWeatherCardData, i: number) => {
      return <WeatherCard key={i} weatherData={weatherData} />;
    }
  );

  return (
    <div className={styles.scrollContainer}>
      <WeatherIcons />
      <div className={styles.cardList}>{weatherCards}</div>
    </div>
  );
};

export default CardsList;
