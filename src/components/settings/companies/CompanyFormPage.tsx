import useI18n from 'i18n/useI18n';
import { Formik, Form } from 'formik';
import ROUTES from 'utils/vars/routes';
import { useParams } from 'next/navigation';
import Link from 'components/general/link/Link';
import Button from 'components/general/button/Button';
import LayoutDefault from 'components/layout/LayoutDefault';
import { NavigateBeforeIcon } from 'components/general/icons';
import Breadcrumb from 'components/general/breadcrumb/Breadcrumb';
import useCompanyForm from 'components/settings/companies/useCompanyForm';
import CompanyFormFields from 'components/settings/companies/CompanyFormFields';
import { getCompanyDefaultTextGenerator, getCompanyTextGenerator, validateCompany } from 'utils/helpers/listing/company-helpers';
import styles from 'components/settings/companies/CompanyFormPage.module.scss';

const CompanyFormPage = () => {
  const { t } = useI18n();
  const { id } = useParams();
  const {
    countries,
    company,
    onSubmit,
    onUploadLogo,
    onDeleteLogo,
  } = useCompanyForm(id);

  return (
    <LayoutDefault>
      <Breadcrumb
        getTextGenerator={getCompanyTextGenerator(t)}
        getDefaultTextGenerator={getCompanyDefaultTextGenerator}
      />
      <div className={styles.container}>
        {/*<Typography variant="h4">{t('settings.company.title')}</Typography>*/}
        <Formik
          initialValues={{ company }}
          validate={validate}
          onSubmit={onSubmit}
          enableReinitialize
        >
          {
            ({ values, setFieldValue }) => (
              <Form>
                <CompanyFormFields
                  countries={countries}
                  onUploadLogo={onUploadLogo(values.company?.id, null, setFieldValue)}
                  onDeleteLogo={onDeleteLogo(values.company?.id, setFieldValue)}
                />
                <div className={styles.buttons}>
                  <Link href={ROUTES.SETTINGS_COMPANIES} className={styles.backLink}>
                    <NavigateBeforeIcon />
                    {t('general.navigate.back')}
                  </Link>
                  <Button type="submit" color="primary" variant="contained">
                    {t('settings.company.submit')}
                  </Button>
                </div>
              </Form>
            )
          }
        </Formik>
      </div>
    </LayoutDefault>
  );
};

const validate = (values: any) => {
  const errors = validateCompany(values.company);
  if (Object.keys(errors).length) return { company: validateCompany(values.company) };
  return {};
};

export default CompanyFormPage;