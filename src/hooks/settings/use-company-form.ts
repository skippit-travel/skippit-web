import useSWR, { mutate } from 'swr';
import ROUTES from 'utils/vars/routes';
import { useRouter } from 'next/router';
import api from 'actions/api';
import { paths } from 'actions/paths';
import useCountries from 'hooks/settings/use-countries';
import useUploadCompanyLogo from 'hooks/file/use-upload-company-logo';
import { useNotification } from 'components/general/notification';
import { CompanyInitialValues } from 'utils/helpers/listing/company-helpers';
import transformCompanyDetails from 'utils/transform/transform-company-details';
import type CompanyDef from 'utils/shapes/general/company-def';
import type * as Api from 'utils/shapes/api-types';

export default function useCompanyForm(id?: string) {
  const router = useRouter();
  const { countries } = useCountries();
  const { data: companyData, mutate: refreshCompany } = useSWR<Api.CompanyDetailsResponse>(id ? paths.company(id) : null);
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
    await Promise.all([refreshCompany(), mutate(paths.companies)]);
    router.push(ROUTES.SETTINGS_COMPANIES);
  };

  return {
    countries: countries.map(country => ({ value: country.id, label: country.name })),
    company,
    onSubmit,
    onUploadLogo,
    onDeleteLogo,
  };
}
