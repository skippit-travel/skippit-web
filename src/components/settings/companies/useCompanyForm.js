import { useState, useEffect, useCallback } from 'react';
import useI18n from 'i18n/useI18n';
import ROUTES from 'utils/vars/routes';
import { useRouter } from 'next/router';
import { Backend, ajaxService } from 'actions';
import useUploadCompanyLogo from 'hooks/file/useUploadCompanyLogo';
import { CompanyInitialValues } from 'utils/helpers/listing/company-helpers';
import transformCompanyDetails from 'utils/transform/transform-company-details';

export default function useCompanyForm(id) {
  const { t } = useI18n();
  const router = useRouter();
  const [countries, setCountries] = useState([]);
  const [company, setCompany] = useState(CompanyInitialValues);
  const { onUpload: onUploadLogo, onDelete: onDeleteLogo } = useUploadCompanyLogo(company.id);

  const onSubmit = useCallback(async values => {
    try {
      !values.company.id
        ? await ajaxService.post(Backend.SETTINGS_COMPANIES, values.company)
        : await ajaxService.put(Backend.SETTINGS_COMPANIES, values.company);
    } finally {
      router.push(ROUTES.SETTINGS_COMPANIES);
    }
  }, [router]);

  useEffect(() => {
    if (id) {
      ajaxService.get(Backend.SETTINGS_COMPANIES, id)
        .then(res => res.data && setCompany(transformCompanyDetails(res.data)))
        .catch(() => {})
    }
  }, [id]);

  useEffect(() => {
    ajaxService.get(Backend.COMMONS_COUNTRIES)
      .then(res => res.data && setCountries(res.data.map(country => ({ value: country.id, label: t(country.name) }))));
  }, [t]);

  return {
    countries,
    company,
    onSubmit,
    onUploadLogo,
    onDeleteLogo,
  }
}