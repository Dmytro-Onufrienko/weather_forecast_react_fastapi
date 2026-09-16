import { FC } from "react";
import styles from "./index.module.css";

const WeatherCard: FC = () => {
  return (
    <div className={styles.icons}>
      <p className={styles.hour}>
        <img src="./images/time.svg" className={styles.icon} />
      </p>
      <div className={styles.weatherIconContainer}>-</div>
      <h1 className={styles.paragraph}>-</h1>
      <div>
        <h1 className={styles.paragraph}>
          <img src="./images/thermometer.svg" className={styles.icon} />
        </h1>
        <p className={styles.paragraph}>
          <img src="./images/windy.svg" className={styles.icon} />
        </p>
        <p className={styles.paragraph}>
          <img src="./images/humidity.svg" className={styles.icon} />
        </p>
        <p className={styles.paragraph}>
          <img src="./images/pressure.svg" className={styles.icon} />
        </p>
      </div>
    </div>
  );
};

export default WeatherCard;
