import useSWR, { mutate } from 'swr';
import useI18n from 'i18n/use-i18n';
import ROUTES from 'utils/vars/routes';
import { useRouter } from 'next/router';
import api from 'actions/api';
import { paths } from 'actions/paths';
import useUploadCompanyLogo from 'hooks/file/use-upload-company-logo';
import { useNotification } from 'components/general/notification';
import { CompanyInitialValues } from 'utils/helpers/listing/company-helpers';
import transformCompanyDetails from 'utils/transform/transform-company-details';
import type CompanyDef from 'utils/shapes/general/company-def';
import type * as Api from 'utils/shapes/api-types';

export default function useCompanyForm(id?: string) {
  const { t, locale } = useI18n();
  const router = useRouter();
  const { data: countryData = [] } = useSWR<Api.CountryResponse[]>([paths.commonsCountries, { locale }]);
  const { data: companyData } = useSWR<Api.CompanyDetailsResponse>(id ? paths.company(id) : null);
  const countries = countryData.map(country => ({ value: country.id, label: t(country.name) }));
  const company = companyData ? transformCompanyDetails(companyData) : CompanyInitialValues;
  const { onUpload: onUploadLogo, onDelete: onDeleteLogo } = useUploadCompanyLogo();
  const { notifyError } = useNotification();

  const onSubmit = async (values: { company: CompanyDef }) => {
    try {
      if (values.company.id) await api.put(paths.companies, values.company);
      else await api.post(paths.companies, values.company);
    } catch {
      notifyError('settings.company.save.failed');
      return;
    }
    await mutate(paths.companies);
    router.push(ROUTES.SETTINGS_COMPANIES);
  };

  return {
    countries,
    company,
    onSubmit,
    onUploadLogo,
    onDeleteLogo,
  };
}
