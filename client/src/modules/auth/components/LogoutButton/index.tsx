import { Button, Popconfirm } from "antd";
import { useLogout } from "../../hooks/useLogout";
import { SizeType } from "antd/es/config-provider/SizeContext";
import { FC } from "react";

type LogoutButtonProps = { size?: SizeType }

const LogoutButton: FC<LogoutButtonProps> = ({ size }) => {
  const logout = useLogout();

  const handleSignOut = async () => {
    logout();
  };

  return (
    <Popconfirm
      title="Logout"
      description="Are you sure?"
      onConfirm={handleSignOut}
      okText="Yes"
      cancelText="No"
    >
      <Button size={size} type="primary">
        Logout
      </Button>
    </Popconfirm>
  );
};

export default LogoutButton;
