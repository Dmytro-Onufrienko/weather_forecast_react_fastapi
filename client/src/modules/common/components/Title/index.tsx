import { Typography } from "antd";
import { FC } from "react";

type TitleProps = { text: string, className?: string }

const Title: FC<TitleProps> = ({ text, className }) => {
  return (
    <Typography.Title className={className}>
      {text}
    </Typography.Title>
  )
}

export default Title