import CitiesList from '@src/modules/cities/components/CitiesList';
import AddCityButton from '@src/modules/cities/components/AddCityButton';
import { IComponents } from "@common/interfaces/IComponent";
import CityListItem from './CityListItem';
import RemoveCityButton from './RemoveCityButton';

export const components: IComponents = {
  AddCityButton,
  CitiesList,
  CityListItem,
  RemoveCityButton
}