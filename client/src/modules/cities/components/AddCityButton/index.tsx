import { Button, message } from "antd";
import { FC, useEffect, useState } from "react";
import { useAddCity, useGetCurrentCity, useRemoveCity } from "../../hooks/city";
import { ICity } from "../../interfaces/ICity";
import { useGetCities } from "../../hooks/cities";
import styles from './styles.module.css'

const AddCityButton: FC = () => {
  const [messageApi, contextHolder] = message.useMessage();
  const cities: ICity[] = useGetCities();
  const addCity = useAddCity();
  const removeCity = useRemoveCity();
  const currentCity: ICity | null = useGetCurrentCity();
  const [cityAdded, setCityAdded] = useState<boolean>(false);

  useEffect(() => {
    const cityIsAlreadyAdded: boolean = cities.some(
      (city: ICity) => city.geonamesId === currentCity?.geonamesId
    );

    setCityAdded(cityIsAlreadyAdded);
  }, [currentCity, cities]);

  const onAddCity = () => {
    const favoritesIsFull: boolean = cities.length >= 10;

    if (favoritesIsFull) {
      return messageApi.open({
        type: "warning",
        content: "Favorites is full",
      });
    }

    currentCity && addCity(currentCity);
    setCityAdded(true);

    return messageApi.open({
      type: "success",
      content: "Added to favorites",
    });
  };

  const onRemoveCity = () => {
    currentCity && removeCity(currentCity);
    setCityAdded(false);

    return messageApi.open({
      type: "success",
      content: "Removed from favorites",
    });
  };

  const onPin = () => {
    return cityAdded ? onRemoveCity() : onAddCity();
  };

  return (
    <>
      {contextHolder}
      {cityAdded ? (
        <Button onClick={onPin}>
          <img
            src="./images/trash.svg"
            alt="Remove"
            className={styles.icon}
          />
        </Button>
      ) : (
        cities.length < 10 && <Button onClick={onPin}>Add</Button>
      )}
    </>
  );
};

export default AddCityButton;
