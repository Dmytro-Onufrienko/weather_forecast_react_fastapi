import { FC } from "react";
import styles from "../authCard.module.css";
import LoginForm from "@src/modules/auth/components/LoginForm";

export const Login: FC = () => {
  return (
    <div className={styles.page}>
      <div className={styles.card}>
        <LoginForm />
      </div>
    </div>
  );
};
