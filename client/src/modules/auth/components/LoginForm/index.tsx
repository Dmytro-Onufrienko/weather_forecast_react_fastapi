import styles from "./styles.module.css";
import PasswordInput from "@src/modules/common/components/PasswordInput";
import EmailInput from "@src/modules/common/components/EmailInput";
import { notification } from "antd";
import { useState } from "react";
import { Link } from "react-router-dom";
import { Form } from "antd";
import { Credentials } from "@common/types/Credentials";
import { SubmitHandler, useForm } from "react-hook-form";
import LoadingSpiner from "@src/modules/common/components/LoadingSpiner";
import { useLazyLoginRequestQuery } from "../../api/authApiSlice";
import { useNavigate } from "react-router-dom";
import { PAGE_URLS } from "@src/modules/common/constants/PageUrls";

const LoginForm = () => {
  const {
    handleSubmit: useHandleSubmit,
    control,
    formState,
  } = useForm<Credentials>();
  const navigate = useNavigate();
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [notificationApi, notificationContextHolder] =
    notification.useNotification();
  const [signInRequest] = useLazyLoginRequestQuery();

  const handleSubmit: SubmitHandler<Credentials> = async (credentials) => {
    try {
      setIsLoading(true);
      await signInRequest(credentials).unwrap();
      navigate(PAGE_URLS.FORECAST, { replace: true });
    } catch (error) {
      const body = (error as { data?: { message?: string; detail?: string } }).data;
      const message =
        body?.message ?? body?.detail ?? (error as { message?: string }).message;
      notificationApi.error({
        message: "Error",
        description: message,
        placement: "top",
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <>
      {notificationContextHolder}
      <Form
        onFinish={useHandleSubmit(handleSubmit)}
        className={styles.form}
        name="login"
        autoComplete="off"
        layout="vertical"
      >
        <h1 className={styles.title}>Log in</h1>
        <p className={styles.subtitle}>
          Your pinned cities and their forecast for the next five days.
        </p>
        <EmailInput control={control} errors={formState.errors} />
        <PasswordInput control={control} errors={formState.errors} />
        {isLoading ? (
          <div className={styles.spinner}>
            <LoadingSpiner />
          </div>
        ) : (
          <button type="submit" className={styles.submit}>
            Log in
          </button>
        )}
        <p className={styles.alt}>
          No account yet? <Link to={PAGE_URLS.REGISTER}>Create one</Link>
        </p>
      </Form>
    </>
  );
};

export default LoginForm;
