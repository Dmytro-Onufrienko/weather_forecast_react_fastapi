import styles from "./styles.module.css";
import { hooks } from "@src/modules/common";
import { RootState } from "@src/store";
import { FC } from "react";
import { Link } from "react-router-dom";
import { PAGE_URLS } from "@common/constants/PageUrls";

// A stand-in day, shown so the page can demonstrate the product instead of
// describing it. Labelled "Example" in the UI - it is never live data.
const EXAMPLE_DAY = [
  { hour: "09:00", temperature: 18 },
  { hour: "12:00", temperature: 21 },
  { hour: "15:00", temperature: 22 },
  { hour: "18:00", temperature: 19 },
  { hour: "21:00", temperature: 16 },
  { hour: "00:00", temperature: 14 },
];

const EXAMPLE_METRICS = [
  { icon: "thermometer", label: "feels like 20°C" },
  { icon: "windy", label: "14 km/h" },
  { icon: "humidity", label: "46%" },
  { icon: "pressure", label: "748 mm" },
];

export const Dashboard: FC = () => {
  const user = hooks.useAppSelector((state: RootState) => state.user.user);

  return (
    <section className={styles.dashboard}>
      <div className={styles.intro}>
        <h1 className={styles.headline}>Your cities, every three hours.</h1>
        <p className={styles.lede}>
          Pin up to ten places and get the next five days in three-hour steps:
          temperature, wind, humidity and pressure for each one.
        </p>
        <Link
          to={user ? PAGE_URLS.FORECAST : PAGE_URLS.LOGIN}
          className={styles.cta}
        >
          {user ? "See your forecast" : "Log in to start"}
        </Link>
      </div>

      <figure className={styles.preview}>
        <figcaption className={styles.previewHead}>
          <span className={styles.city}>Lviv</span>
          <span className={styles.tag}>Example</span>
        </figcaption>

        <p className={styles.now}>
          <span className={styles.temperature}>21</span>
          <span className={styles.degree}>°C</span>
          <span className={styles.condition}>Broken clouds</span>
        </p>

        <ul className={styles.metrics}>
          {EXAMPLE_METRICS.map(({ icon, label }) => (
            <li key={icon} className={styles.metric}>
              <img src={`/images/${icon}.svg`} alt="" className={styles.icon} />
              {label}
            </li>
          ))}
        </ul>

        <ol className={styles.strip}>
          {EXAMPLE_DAY.map(({ hour, temperature }) => (
            <li key={hour} className={styles.step}>
              <span className={styles.stepHour}>{hour}</span>
              <span className={styles.stepTemperature}>{temperature}°</span>
            </li>
          ))}
        </ol>
      </figure>
    </section>
  );
};
