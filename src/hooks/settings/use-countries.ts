import useSWR from 'swr';
import { paths } from 'actions/paths';
import useI18n from 'i18n/use-i18n';
import type * as Api from 'utils/shapes/api-types';

export default function useCountries() {
  const { locale } = useI18n();
  const { data: countries = [] } = useSWR<Api.CountryResponse[]>([paths.commonsCountries, { locale }]);
  const countryName = (id?: number | '') => countries.find(country => country.id === id)?.name;
  return { countries, countryName };
}
