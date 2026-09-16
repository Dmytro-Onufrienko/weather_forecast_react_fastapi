import { Button, Drawer } from 'antd';
import { FC, useState } from 'react'
import styles from './styles.module.css';
import CitiesRadioGroup from './CitiesRadioGroup';
import { useGetCities } from '../../hooks/cities';
import { ICity } from '../../interfaces/ICity';

const MobileCitiesList: FC = () => {
  const cities: ICity[] = useGetCities()
  const [open, setOpen] = useState(false);

  return (
    <div className={styles.mobileContainer}>
      <Button type="primary" onClick={() => setOpen(true)} >
        Favorite
      </Button>
      <Drawer
        className={styles.menu}
        width={250}
        title={<p>Favorites {cities.length}/10</p>}
        placement='right'
        onClose={() => setOpen(false)}
        open={open}
        key='left'
      >
        <div style={{height: '100%'}}>
          <CitiesRadioGroup cities={cities} onCityChange={() => setOpen(false)} />
        </div>
      </Drawer>
    </div>
  )
}

export default MobileCitiesList
