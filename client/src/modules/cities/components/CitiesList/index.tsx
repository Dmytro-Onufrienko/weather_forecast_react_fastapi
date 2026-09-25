import styles from './styles.module.css'
import CitiesRadioGroup from './CitiesRadioGroup';
import { useGetCities } from '../../hooks/cities';
import { ICity } from '../../interfaces/ICity';
import { FC } from 'react';

const CitiesList: FC = () => {  
  const cities: ICity[] = useGetCities()
  
  return (
    <div className={styles.container}>
      <h1 className={styles.headerLocal}>
        Favorites <span className={styles.count}>{cities.length}/10</span>
      </h1>
      {cities.length === 0 ? (
        <p className={styles.empty}>Add a city to keep its forecast one click away.</p>
      ) : (
        <CitiesRadioGroup cities={cities} />
      )}
    </div>
  );
};

export default CitiesList;
