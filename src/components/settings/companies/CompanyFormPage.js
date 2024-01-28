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
import styled from 'styled-components';

const ContainerSC = styled.div`
  width: 100%;
  flex: 1;
  display: flex;
  flex-direction: column;
  ${({ theme }) => theme.media.laptop`
    width: 60%;
    margin: 0 auto;
  `}
`;
const ButtonsSC = styled.div`
  display: flex;
  justify-content: space-between;
`;
const BackLinkSC = styled(Link)`
  display: inline-flex;
  align-items: center;
  gap: ${props => props.theme.space.xxxsmall};
  text-decoration: none;
  &:hover {
    text-decoration: underline;
  }
`;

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
      <ContainerSC>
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
                <ButtonsSC>
                  <BackLinkSC href={ROUTES.SETTINGS_COMPANIES}>
                    <NavigateBeforeIcon />
                    {t('general.navigate.back')}
                  </BackLinkSC>
                  <Button type="submit" color="primary" variant="contained">
                    {t('settings.company.submit')}
                  </Button>
                </ButtonsSC>
              </Form>
            )
          }
        </Formik>
      </ContainerSC>
    </LayoutDefault>
  );
};

const validate = values => {
  const errors = validateCompany(values.company);
  if (Object.keys(errors).length) return { company: validateCompany(values.company) };
  return {};
};

export default CompanyFormPage;