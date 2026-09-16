import { Layout } from "antd"
import styles from './styles.module.css'
import { FC } from "react"

export const Footer: FC = () => {
  return (
    <Layout.Footer className={styles.footer}>
      <p>Weather forecast ©{new Date().getFullYear()}</p>
    </Layout.Footer>
  )
}