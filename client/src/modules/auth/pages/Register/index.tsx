import { FC } from "react";
import styles from "../authCard.module.css";
import RegisterForm from "@src/modules/auth/components/RegisterForm";

export const Register: FC = () => {
  return (
    <div className={styles.page}>
      <div className={styles.card}>
        <RegisterForm />
      </div>
    </div>
  );
};
