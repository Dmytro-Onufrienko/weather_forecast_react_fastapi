import styles from "./styles.module.css";
import { FC, useEffect, useState } from "react";
import { IWeatherData } from "@forecast/interfaces/IWeatherData";
import { ICity } from "@src/modules/cities/interfaces/ICity";
import LoadingSpiner from "@src/modules/common/components/LoadingSpiner";
import CardsList from "../CardsList";
import DayTabs from "../DayTabs";
import { Card } from "antd";
import FullDay from "../FullDay";
import { useGetDaylieForecastQuery } from "../../api/forecastApiSlice";
import { getDaylieSortedForecast } from "../../helpers/parseDaylieForecast";

type HourlyWeatherProps = { city: ICity }

const HourlyWeather: FC<HourlyWeatherProps> = ({ city }) => {
  const { data: forecast, isLoading, isFetching } = useGetDaylieForecastQuery(city.geonamesId);
  const [sortedWeather, setSortedWeather] = useState<Record<string, IWeatherData[]>>({});
  const [currentWeather, setCurrentWeather] = useState<IWeatherData[]>([]);

  const onTabChange = (activeDay: string): void => {
    if (!sortedWeather) {
      return;
    }


    const currentWeather = sortedWeather[activeDay];
    setCurrentWeather(currentWeather);
  };

  useEffect(() => {
    if (!forecast) {
      return;
    }

    const sortedForecast = getDaylieSortedForecast(forecast.weatherForecast);
    const [currentWeather] = Object.values(sortedForecast)
    setSortedWeather(sortedForecast);
    setCurrentWeather(currentWeather);
  }, [forecast]);

  return (
    <Card
      className={styles.hourlyWeather}
      headStyle={{ padding: "0" }}
      bodyStyle={{ padding: "0", minHeight: "210px" }}
      title={isLoading || isFetching ? (
          <LoadingSpiner />
        ) : (
          sortedWeather && (
            <DayTabs daylieForecast={sortedWeather} onTabChange={onTabChange} />
          )
      )}
      extra={currentWeather?.[0] && <FullDay fullDay={currentWeather[0]?.weatherTime} />}
    >
      <div className={styles.cardBody}>
        {isLoading || isFetching ? (
          <LoadingSpiner />
        ) : currentWeather && (
          <CardsList currentWeather={currentWeather} />
        )}
      </div>
    </Card>
  );
};

export default HourlyWeather;
