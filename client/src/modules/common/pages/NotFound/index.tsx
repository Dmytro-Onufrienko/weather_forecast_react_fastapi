import { Link } from 'react-router-dom';
import { PAGE_URLS } from '../../constants/PageUrls';
import styles from './styles.module.css'

const NotFound = () => {
  return (
    <div className={styles.notFoundContainer}>
      <h1 className={styles.FOF}>404</h1>
      <p className={styles.NF}>Oops! Сторінку не знайдено.</p>
      <Link to={PAGE_URLS.FORECAST}>Go to home page</Link>
     
    </div>
  );
};

export default NotFound;