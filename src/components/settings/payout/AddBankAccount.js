import PropTypes from 'prop-types';
import { withAuth } from 'auth';
import { isValidIBAN, isValidBIC } from 'ibantools';
import { Formik, Form } from 'formik';
import ROUTES from 'utils/vars/routes';
import PayoutType from 'utils/vars/PayoutType';
import NavigateBeforeIcon from '@mui/icons-material/NavigateBefore';
import Link from 'components/general/link/Link';
import Button from 'components/general/button/Button';
import { TextField } from 'components/general/fields';
import Typography from 'components/general/typography/Typography';
import styled from 'styled-components';

const FormSC = styled(Form)`
  width: 100%;
  flex: 1;
  display: flex;
  flex-direction: column;
  ${({ theme }) => theme.media.laptop`
    width: 60%;
    margin: 0 auto;
  `}
`;
const FormFieldSC = styled.div`
  && {
    margin-bottom: ${props => props.theme.space.small};
  }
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

const InitialData = {
  type: PayoutType.BANK_ACCOUNT,
  holderName: '',
  bankName: '',
  swift: '',
  iban: '',
  ibanConfirm: '',
};

const AddBankAccount = ({ onSubmit, t }) => (
  <Formik
    initialValues={InitialData}
    onSubmit={onSubmit}
    validate={validate}
    enableReinitialize
  >
    {
      () => (
        <FormSC>
          <Typography variant="h4">{t('settings.payout.add.bank.account.title')}</Typography>
          <FormFieldSC
            name="holderName"
            label={t('settings.payout.add.bank.account.holderName')}
            placeholder={t('settings.payout.add.bank.account.holderName')}
            variant="outlined"
            as={TextField}
          />
          <FormFieldSC
            name="bankName"
            label={t('settings.payout.add.bank.account.bankName')}
            placeholder={t('settings.payout.add.bank.account.bankName')}
            variant="outlined"
            as={TextField}
          />
          <FormFieldSC
            name="swift"
            label={t('settings.payout.add.bank.account.swift')}
            placeholder={t('settings.payout.add.bank.account.swift')}
            variant="outlined"
            as={TextField}
          />
          <FormFieldSC
            name="iban"
            label={t('settings.payout.add.bank.account.iban')}
            placeholder={t('settings.payout.add.bank.account.iban')}
            variant="outlined"
            as={TextField}
          />
          <FormFieldSC
            name="ibanConfirm"
            label={t('settings.payout.add.bank.account.ibanConfirm')}
            placeholder={t('settings.payout.add.bank.account.ibanConfirm')}
            variant="outlined"
            as={TextField}
          />
          <ButtonsSC>
            <BackLinkSC href={ROUTES.SETTINGS_PAYMENTS_PAYOUTS}>
              <NavigateBeforeIcon />
              {t('general.navigate.back')}
            </BackLinkSC>
            <Button type="submit" color="primary" variant="contained">
              {t('settings.payout.add.bank.account.submit')}
            </Button>
          </ButtonsSC>
        </FormSC>
      )
    }
  </Formik>
);

AddBankAccount.propTypes = {
  onSubmit: PropTypes.func.isRequired,
  t: PropTypes.func.isRequired,
};

function validate(values) {
  const errors = {};

  if (!values.holderName || values.holderName === '') {
    errors.holderName = 'Holder name is required';
  }
  if (!values.bankName || values.bankName === '') {
    errors.bankName = 'Bank name is required';
  }

  if (!values.swift || values.swift === '') {
    errors.swift = 'Swift / BIC ID is required';
  } else if (!isValidBIC(values.swift)) {
    errors.swift = 'Swift / BIC ID is not valid';
  }

  if (!values.iban || values.iban === '') {
    errors.iban = 'IBAN is required';
  }
  if (!isValidIBAN(values.iban)) {
    errors.iban = 'IBAN is not valid';
  }
  if (values.iban !== values.ibanConfirm) {
    errors.ibanConfirm = 'IBAN and confirm IBAN do not match';
  }

  return errors;
}

export default withAuth(AddBankAccount);
