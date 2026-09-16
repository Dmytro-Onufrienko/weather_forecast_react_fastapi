import { format } from "date-fns";
import styles from "./styles.module.css";
import { FC } from "react";

type FullDayProps = { fullDay: Date }

const FullDay: FC<FullDayProps> = ({fullDay}) => {
  const formatedDay: string = format(new Date(fullDay || ''), 'iiii dd MMMM');
  const [weekDay, date, month] = formatedDay.split(' ')

  return (
    <div className={styles.currentDay}>
      <p>{`${weekDay} ${date}`}</p>
      <p>{month}</p>
    </div>
  )
}

export default FullDay