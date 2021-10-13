import PropTypes from 'prop-types';
import { withAuth } from 'auth';
import { Formik, Form } from 'formik';
import ROUTES from 'utils/vars/routes';
import PayoutType from 'utils/vars/PayoutType';
import NavigateBeforeIcon from '@mui/icons-material/NavigateBefore';
import Link from 'components/general/link/Link';
import Button from 'components/general/button/Button';
import { TextField } from 'components/general/fields';
import Typography from 'components/general/typography/Typography';
import mediaQueries from 'utils/media-queries';
import styled from 'styled-components';

const FormSC = styled(Form)`
  width: 100%;
  flex: 1;
  display: flex;
  flex-direction: column;
  ${mediaQueries.desktop`
    width: 60%;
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

export default withAuth(AddBankAccount);
