import styles from "./styles.module.css";
import { Layout } from "antd";
import HomeButton from "@src/modules/common/components/HomeButton";
import { IUser } from "@src/modules/user/interfaces/IUser";
import { useAppSelector } from "../../hooks/redux";
import { RootState } from "@src/store";
import LogoutButton from '@src/modules/auth/components/LogoutButton';
import { FC } from "react";

const Header: FC = () => {
  const user: IUser | undefined = useAppSelector((state: RootState) => state.user.user);

  return (
    <Layout.Header className={styles.header}>
      <HomeButton />
      <div className={styles.button}>
        {user && <LogoutButton />}
      </div>
    </Layout.Header>
  );
};

export default Header;
