import Segmented, { SegmentedValue } from "antd/es/segmented";
import { FC, useEffect, useState } from "react";
import { IWeatherData } from "../../interfaces/IWeatherData";

type DayTabsProps = {
  daylieForecast: Record<string, IWeatherData[]>;
  onTabChange: (day: string) => void;
};

type TabsOption = {
  label: JSX.Element;
  value: string;
};

const getDayLabel = (index: number, day: string) => {
  switch (index) {
    case 0:
      return "Today";
    case 1:
      return "Tomorrow";
    default:
      return day;
  }
};

const DayTabs: FC<DayTabsProps> = ({ daylieForecast, onTabChange }) => {
  const [activeDay, setActiveDay] = useState<string>("");
  const [tabs, setTabs] = useState<TabsOption[]>([]);

  useEffect(() => {
    const days = Object.keys(daylieForecast);
    const tabsOptions: TabsOption[] = days.reduce(
      (acc: TabsOption[], day: string, i) => {
        const item: TabsOption = {
          label: <p>{getDayLabel(i, day)}</p>,
          value: day,
        };

        return [...acc, item];
      },
      []
    );
    setTabs(tabsOptions);
    setActiveDay(days[0]);
  }, [daylieForecast]);

  return (
    tabs.length !== 0 && (
      <Segmented
        options={tabs}
        size="large"
        defaultValue={activeDay}
        onChange={(value: SegmentedValue) => onTabChange(value as string)}
      />
    )
  );
};

export default DayTabs;
