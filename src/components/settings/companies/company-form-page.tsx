import { Formik, Form } from 'formik';
import { useParams } from 'next/navigation';
import useI18n from 'i18n/use-i18n';
import ROUTES from 'utils/vars/routes';
import type CompanyDef from 'utils/shapes/general/company-def';
import useCompanyForm from 'hooks/settings/use-company-form';
import FormActions from 'components/settings/form-actions';
import SettingsLayout from 'components/settings/settings-layout';
import Breadcrumb from 'components/general/breadcrumb/breadcrumb';
import CompanyFormFields from 'components/settings/companies/company-form-fields';
import { getCompanyDefaultTextGenerator, getCompanyTextGenerator, validateCompany } from 'utils/helpers/listing/company-helpers';

const validate = (values: { company: CompanyDef }) => {
  const errors = validateCompany(values.company);
  return Object.keys(errors).length ? { company: errors } : {};
};

const CompanyFormPage = () => {
  const { t } = useI18n();
  const { id } = useParams();
  const { countries, company, onSubmit, onUploadLogo, onDeleteLogo } = useCompanyForm(typeof id === 'string' ? id : undefined);

  return (
    <SettingsLayout
      title={id ? company.registeredName || t('settings.companies.title') : t('settings.company.add')}
      breadcrumb={<Breadcrumb getTextGenerator={getCompanyTextGenerator(t)} getDefaultTextGenerator={getCompanyDefaultTextGenerator} />}
    >
      <Formik initialValues={{ company }} validate={validate} onSubmit={onSubmit} enableReinitialize>
        {({ values, setFieldValue }) => (
          <Form noValidate>
            <CompanyFormFields
              countries={countries}
              onUploadLogo={onUploadLogo(values.company?.id, null, setFieldValue)}
              onDeleteLogo={onDeleteLogo(values.company?.id, setFieldValue)}
            />
            <FormActions backHref={ROUTES.SETTINGS_COMPANIES} submitLabel={t('settings.company.submit')} />
          </Form>
        )}
      </Formik>
    </SettingsLayout>
  );
};

export default CompanyFormPage;
