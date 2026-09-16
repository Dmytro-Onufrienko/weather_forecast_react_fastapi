import styles from "./styles.module.css";
import { FC, useEffect, useState } from "react";
import { Card } from "antd";
import WeatherContainer from "@forecast/components/WeatherContainer";
import CitiesList from "@src/modules/cities/components/CitiesList";
import CitySearchForm from "@src/modules/cities/components/CitySearchForm";
import MobileCitiesList from "@src/modules/cities/components/CitiesList/MobileCitiesList";

const Forecast: FC = () => {
  const [isDesctop, setIsDesctop] = useState<boolean>(false)
  
  useEffect(() => {
    setIsDesctop(window.innerWidth >= 1250);

    const updateWindowDimensions = () => {
      const newWidth = window.innerWidth;
      setIsDesctop(newWidth >= 1250);
    };

    window.addEventListener("resize", updateWindowDimensions);

    return () => window.removeEventListener("resize", updateWindowDimensions);
  }, []);

  return (
    <>
      <div className={styles.container}>
        <div className={styles.mid}>
          <div className={styles.header}>
            <CitySearchForm />
            {!isDesctop && <MobileCitiesList />}
          </div>
          <div className={styles.wrapper}>
            <Card className={styles.card} bodyStyle={{padding: '0'}}>
                <WeatherContainer />
            </Card>
            {isDesctop && <CitiesList />}
          </div>
        </div>
      </div>
    </>
  );
};


export default Forecast;