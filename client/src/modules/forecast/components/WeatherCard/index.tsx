import { FC } from "react";
import { IWeatherCardData } from "../../interfaces/IWeatherCardData";
import styles from "./index.module.css";
import { pHa_to_mmHg } from "@src/modules/forecast/helpers/pHa_to_mmHg";

type WeatherCardProps = { weatherData: IWeatherCardData };

const WeatherCard: FC<WeatherCardProps> = ({ weatherData }) => {
  const { hour, wind, pressure, humidity, temperature, icon, weather } =
    weatherData;

  const isEmptyData = icon === "-" ? styles.noData : styles.extra;

  return (
    <div className={styles.card}>
      <p className={styles.hour}>{hour}</p>
      <div className={styles.weatherIconContainer}>
        {icon === "-" ? (
          icon
        ) : (
          <img
            src={`https://openweathermap.org/img/wn/${icon}@2x.png`}
            className={styles.weatherIcon}
          />
        )}
      </div>
      <h1 className={styles.paragraph}>{weather}</h1>
      <div className={isEmptyData}>
        <h1 className={styles.paragraph}>
          {typeof temperature === "number" ? `${Math.round(temperature)}С°` : temperature}
        </h1>
        <p className={styles.paragraph}>
          {typeof wind === "number" ?  `${Math.round(wind)}m/s` : wind}
        </p>
        <p className={styles.paragraph}>
          {typeof humidity === "number" ? `${humidity}%` : humidity}
        </p>
        <p className={styles.paragraph}>
          {typeof pressure === "number" ? `${pHa_to_mmHg(pressure)}mm` : pressure}
        </p>
      </div>
    </div>
  );
};

export default WeatherCard;
