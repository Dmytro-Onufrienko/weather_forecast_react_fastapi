import { Link } from "react-router-dom";
import { Button } from "antd";
import { FC } from "react";

type NavButtonProps = { address: string }

const NavButton: FC<NavButtonProps> = ({ address }) => {
  return (
    <Button type="primary">
      {address}
      <Link to={`/${address.toLowerCase()}`}></Link>
    </Button>
  );
};

export default NavButton;