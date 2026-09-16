import styles from './styles.module.css'
import CitiesRadioGroup from './CitiesRadioGroup';
import { useGetCities } from '../../hooks/cities';
import { ICity } from '../../interfaces/ICity';
import { FC } from 'react';

const CitiesList: FC = () => {  
  const cities: ICity[] = useGetCities()
  
  return (
    <div className={styles.container}>
      <h1 className={styles.headerLocal}>Favorites {cities.length}/10</h1>
      <CitiesRadioGroup cities={cities} />
    </div>
  );
};

export default CitiesList;
