import styles from "./styles.module.css";
import { Form, Input, notification } from "antd";
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Controller, SubmitHandler, useForm } from "react-hook-form";
import LoadingSpiner from "@src/modules/common/components/LoadingSpiner";
import { PAGE_URLS } from "@src/modules/common/constants/PageUrls";
import {
  emailValidationRule,
  newPasswordValidationRule,
} from "@src/modules/common/helpers/validationRules";
import { useRegisterRequestMutation } from "../../api/authApiSlice";

type RegistrationFields = {
  email: string;
  password: string;
  confirmPassword: string;
};

const RegisterForm = () => {
  const {
    handleSubmit: useHandleSubmit,
    control,
    formState,
    watch,
  } = useForm<RegistrationFields>();
  const navigate = useNavigate();
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [notificationApi, notificationContextHolder] =
    notification.useNotification();
  const [registerRequest] = useRegisterRequestMutation();
  const { errors } = formState;

  const handleSubmit: SubmitHandler<RegistrationFields> = async ({
    email,
    password,
  }) => {
    try {
      setIsLoading(true);
      await registerRequest({ email, password }).unwrap();
      notificationApi.success({
        message: "Account created",
        description: "Log in with your new account.",
        placement: "top",
      });
      navigate(PAGE_URLS.LOGIN, { replace: true });
    } catch (error) {
      const body = (error as { data?: { message?: string; detail?: string } })
        .data;
      const message =
        body?.message ?? body?.detail ?? (error as { message?: string }).message;
      notificationApi.error({
        message: "Could not create the account",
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
        name="register"
        autoComplete="off"
        layout="vertical"
      >
        <h1 className={styles.title}>Create an account</h1>
        <p className={styles.subtitle}>
          Pin up to ten cities and keep their forecast in one place.
        </p>

        <Form.Item className={styles.formItem} label="Email" name="email">
          <Controller
            name="email"
            control={control}
            rules={emailValidationRule}
            render={({ field }) => (
              <>
                <Input {...field} autoComplete="email" />
                <p className={styles.error}>{errors.email?.message}</p>
              </>
            )}
          />
        </Form.Item>

        <Form.Item className={styles.formItem} label="Password" name="password">
          <Controller
            name="password"
            control={control}
            rules={newPasswordValidationRule}
            render={({ field }) => (
              <>
                <Input.Password {...field} autoComplete="new-password" />
                <p className={styles.error}>{errors.password?.message}</p>
              </>
            )}
          />
        </Form.Item>

        <Form.Item
          className={styles.formItem}
          label="Repeat password"
          name="confirmPassword"
        >
          <Controller
            name="confirmPassword"
            control={control}
            rules={{
              required: {
                value: true,
                message: "Repeat the password",
              },
              validate: (value: string) =>
                value === watch("password") || "Passwords do not match",
            }}
            render={({ field }) => (
              <>
                <Input.Password {...field} autoComplete="new-password" />
                <p className={styles.error}>{errors.confirmPassword?.message}</p>
              </>
            )}
          />
        </Form.Item>

        {isLoading ? (
          <div className={styles.spinner}>
            <LoadingSpiner />
          </div>
        ) : (
          <button type="submit" className={styles.submit}>
            Create account
          </button>
        )}

        <p className={styles.alt}>
          Already have an account? <Link to={PAGE_URLS.LOGIN}>Log in</Link>
        </p>
      </Form>
    </>
  );
};

export default RegisterForm;
