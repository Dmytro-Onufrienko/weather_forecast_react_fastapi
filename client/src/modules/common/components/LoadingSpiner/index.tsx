import { Spin } from 'antd'
import classes from './index.module.css'
import { FC } from 'react'

const LoadingSpiner: FC = () => {
  return (<Spin size="large" className={classes.spiner} />)
}

export default LoadingSpiner