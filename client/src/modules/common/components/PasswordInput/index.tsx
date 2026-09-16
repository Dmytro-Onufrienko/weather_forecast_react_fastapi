import { Form, Input } from "antd";
import { Control, Controller, FieldErrors } from "react-hook-form";
import { Credentials } from "../../types/Credentials";
import { passwordValidationRule } from "@src/modules/common/helpers/validationRules";
import styles from "./styles.module.css";
import { FC } from "react";

type PasswordInputProps = {
  control: Control<Credentials>;
  errors: FieldErrors<Credentials>;
};

const PasswordInput: FC<PasswordInputProps> = ({ control, errors }) => {
  return (
    <Form.Item className={styles.formItem} label="Password" name="password">
      <Controller
        name="password"
        control={control}
        rules={passwordValidationRule}
        render={({ field }) => (
          <>
            <Input.Password {...field} />
            <p className={styles.error}>{errors.password?.message || " "}</p>
          </>
        )}
      />
    </Form.Item>
  );
};

export default PasswordInput;
