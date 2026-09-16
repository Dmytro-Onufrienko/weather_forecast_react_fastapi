import styles from './styles.module.css'
import { Button } from "antd";
import { FC } from 'react';
import { NavLink } from "react-router-dom";

const HomeButton: FC = () => {
  return (
    <Button type='text' className={styles.homeButton}>
      <NavLink className={styles.logo_link} to={"/"}>
        <img
          src={"images/weather.png"}
          alt="Home"
          className={styles.logo_image}
        />
      </NavLink>
    </Button>
  );
};

export default HomeButton;