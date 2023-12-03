import {useEffect, useState} from 'react'
import { Formik, Form } from 'formik';
import useI18n from 'i18n/useI18n';
import ROUTES from 'utils/vars/routes';
import { Permission, withAuth } from 'auth';
import { Backend, ajaxService } from 'actions';
import Link from 'components/general/link/Link';
import { TextField } from 'components/general/fields';
import Button from 'components/general/button/Button';
import LayoutDefault from 'components/layout/LayoutDefault';
import { NavigateBeforeIcon } from 'components/general/icons';
import Typography from 'components/general/typography/Typography';
import Breadcrumb from 'components/general/breadcrumb/Breadcrumb';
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
`
const FormSC = styled(Form)`
  display: flex;
  flex-direction: column;
  gap: ${props => props.theme.space.small};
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

const InitialValues = {
  name: '',
  address: '',
  vat: '',
}

const CompanySettingsPage = () => {
  const { t } = useI18n();
  const [company, setCompany] = useState(InitialValues);

  const onSubmit = async values => {
    const res = !values.id
      ? await ajaxService.post(Backend.SETTINGS_COMPANY_DETAILS, values)
      : await ajaxService.put(Backend.SETTINGS_COMPANY_DETAILS, values);
    setCompany(res.data);
  }

  useEffect(() => {
    ajaxService.get(Backend.SETTINGS_COMPANY_DETAILS)
      .then(res => res.data && setCompany(res.data))
      .catch(() => {})
  }, []);

  return (
    <LayoutDefault>
      <Breadcrumb />
      <ContainerSC>
        <Typography variant="h4">{t('settings.company.title')}</Typography>
        <Formik
          initialValues={company}
          validate={validate}
          onSubmit={onSubmit}
          enableReinitialize
        >
          <FormSC>
            <TextField
              name="name"
              placeholder={t('settings.company.name')}
              variant="outlined"
            />
            <TextField
              name="address"
              placeholder={t('settings.company.address')}
              variant="outlined"
            />
            <TextField
              name="vat"
              placeholder={t('settings.company.vat')}
              variant="outlined"
            />
            <ButtonsSC>
              <BackLinkSC href={ROUTES.SETTINGS}>
                <NavigateBeforeIcon />
                {t('general.navigate.back')}
              </BackLinkSC>
              <Button type="submit" color="primary" variant="contained">
                {t('settings.company.submit')}
              </Button>
            </ButtonsSC>
          </FormSC>
        </Formik>
      </ContainerSC>
    </LayoutDefault>
  );
};

function validate(values) {
  const errors = {};

  if (!values.name || values.name === '') {
    errors.name = 'settings.company.name.required';
  }
  if (!values.address || values.address === '') {
    errors.address = 'settings.company.address.required';
  }
  if (!values.vat || values.vat === '') {
    errors.vat = 'settings.company.vat.required';
  }

  return errors;
}


export default withAuth(CompanySettingsPage, [Permission.BUSINESS]);
