import styles from './styles.module.css'

const Error = () => {
  return (
    <div className={styles['error-page-container']}>
      <h1 className={styles['error-message']}>Oops, something went wrong</h1>
      <p className={styles['error-message']}>Try again later.</p>
    </div>
  )
}

export default Error
