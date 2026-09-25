import styles from "./styles.module.css";
import { useGetCurrentWeatherQuery } from "@forecast/api/forecastApiSlice";
import LoadingSpiner from "@src/modules/common/components/LoadingSpiner";
import AddCityButton from "@src/modules/cities/components/AddCityButton";
import { Card } from "antd";
import { ICity } from "@src/modules/cities/interfaces/ICity";
import { format } from "date-fns";
import { FC } from "react";

type CurrentWeatherCardProps = { city: ICity }

const CurrentWeatherCard: FC<CurrentWeatherCardProps> = ({city}) => {
  const { data: currentWeather, isLoading, isFetching } = useGetCurrentWeatherQuery(city.geonamesId);

  return (
    <Card
      headStyle={{padding: "0 5px", minHeight: "45px"}}
      className={styles.currentWeather}
      bodyStyle={{ padding: "5px" }}
      title={city && (<>
          <h1 className={styles.cityName}>
            {city && `${city.name}`}
          </h1>
          <p className={styles.description}>
            {city && `${city.state}, ${city.countryCode}`}
          </p>
        </>
      )}
      extra={<AddCityButton />}
    >
      {isLoading || isFetching ? (
        <LoadingSpiner />
      ) : (
        currentWeather && (
          <div className={styles.cardBody}>
            <div>
                <h1>{format(new Date(currentWeather.weatherTime), 'iiii dd MMMM')}</h1>
                <h1 className={styles.mainTemp}>
                  {Math.round(currentWeather.temperature as number)}°C
                  <img
                    src={`https://openweathermap.org/img/wn/${currentWeather.icon}@2x.png`}
                    className={styles.weatherIcon}
                  />
                </h1>
                <h1 className={styles.weatherStatus}>
                  {currentWeather.weather}
                </h1>
             </div>
            <div className={styles.extra}>
              <>
                <p className={styles.paragraph}>
                  feels like: {Math.round(currentWeather.feelsLike as number)}°C
                </p>
                <p className={styles.paragraph}>
                  <img src="./images/windy.svg" className={styles.icon} />
                  {Math.round((currentWeather.wind as number) * 3.6)}km/h
                </p>
                <p className={styles.paragraph}>
                  <img src="./images/humidity.svg" className={styles.icon} />
                  {currentWeather.humidity}%
                </p>
                <p className={styles.paragraph}>
                  <img src="./images/pressure.svg" className={styles.icon} />
                  {currentWeather.pressure}hPa
                </p>
              </>
            </div>
          </div>
        )
      )}
    </Card>
  );
};

export default CurrentWeatherCard;
