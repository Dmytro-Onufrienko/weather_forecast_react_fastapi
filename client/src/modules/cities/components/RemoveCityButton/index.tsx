import { Popconfirm, message } from "antd";
import { useRemoveCity } from "../../hooks/city";
import { FC } from "react";
import { ICity } from "../../interfaces/ICity";

type CityProps = {city: ICity}

const RemoveCityButton: FC<CityProps> = ({ city }) => {
  const [messageApi, contextHolder] = message.useMessage();
  const removeCity = useRemoveCity();

  const handleClick = () => {
    removeCity(city);
    
    return messageApi.open({
      type: 'success',
      content: 'City removed',
    });
  };

  return (
    <>
      {contextHolder}
      <Popconfirm
        placement="topRight"
        title="Remove city"
        description="Are you sure?"
        onConfirm={handleClick}
        okText="Yes"
        cancelText="No"
      >
        remove
      </Popconfirm>
    </>
  )
};

export default RemoveCityButton;
