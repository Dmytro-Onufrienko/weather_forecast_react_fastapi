import { Outlet } from "react-router-dom"
import Header from "../Header"
import { Footer } from "@src/modules/common/components/Footer"
import { useEffect, useState } from "react";
import { FC } from 'react'
import LoadingSpiner from "../LoadingSpiner";
import styles from './styles.module.css'

const Layout: FC = () => {
  const [loading, setLoading] = useState(true);

  useEffect(() => {

    setLoading(false);
  }, []);

  return (
    loading ? (
      <LoadingSpiner />
    ) : (
      <div className={styles.layout}>
        <Header />
          <div className={styles.outlet}>
            <Outlet />
          </div>
        <Footer />
      </div>
    )
    
  )
}

export default Layout;