import { Form, Input } from "antd";
import { FC } from "react";
import { Controller, Control, FieldErrors } from "react-hook-form";
import { Credentials } from "../../types/Credentials";
import { emailValidationRule } from "@src/modules/common/helpers/validationRules";
import styles from "./styles.module.css";

type EmailInputProps = {
  control: Control<Credentials>;
  errors: FieldErrors<Credentials>;
};

const EmailInput: FC<EmailInputProps> = ({ control, errors }) => {
  return (
    <Form.Item className={styles.formItem} label="Email" name="email">
      <Controller
        name="email"
        rules={emailValidationRule}
        control={control}
        render={({ field }) => (
          <>
            <Input {...field} />
            <p className={styles.error}>{errors.email?.message}</p>
          </>
        )}
      />
    </Form.Item>
  );
};

export default EmailInput;
