import RemoveCityButton from "../RemoveCityButton";
import { Button, Dropdown, Radio } from "antd";
import styles from "./styles.module.css";
import { ICity } from "../../interfaces/ICity";
import { FC } from "react";

type CityListItemProps = { city: ICity, index: number }

const CityListItem: FC<CityListItemProps> = ({city, index}) => {
  const items = [
    {
      label: <RemoveCityButton city={city} />,
      key: "remove",
    },
  ];

  return (
    <div className={styles.listItem}>
      <Radio.Button className={styles.city} key={index} value={index}>
        {`${city.name}, ${city.countryCode}`}
      </Radio.Button>
      <Dropdown menu={{items}}><Button>...</Button></Dropdown>
    </div>
  );
};

export default CityListItem;
