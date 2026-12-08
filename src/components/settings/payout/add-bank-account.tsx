import withAuth from 'auth/with-auth';
import useI18n from 'i18n/use-i18n';
import { Formik, Form, type FormikErrors } from 'formik';
import ROUTES from 'utils/vars/routes';
import PayoutType from 'utils/vars/payout-type';
import Link from 'next/link';
import { isValidIBAN, isValidBIC } from 'ibantools';
import Button from '@mui/material/Button';
import TextField from 'components/general/fields/text-field';
import NavigateBeforeIcon from '@mui/icons-material/NavigateBefore';
import Typography from '@mui/material/Typography';
import styles from 'components/settings/payout/add-bank-account.module.scss';

const InitialData = {
  type: PayoutType.BANK_ACCOUNT,
  holderName: '',
  bankName: '',
  swift: '',
  iban: '',
  ibanConfirm: '',
};

export type BankAccountValues = typeof InitialData;

type Props = {
  onSubmit: (values: BankAccountValues) => void;
};

const AddBankAccount = ({ onSubmit }: Props) => {
  const { t } = useI18n();
  return (
    <Formik
      initialValues={InitialData}
      onSubmit={onSubmit}
      validate={validate}
      enableReinitialize
    >
      {
        () => (
          <Form className={styles.form}>
            <Typography variant="h4">{t('settings.payout.add.bank.account.title')}</Typography>
            <TextField
              name="holderName"
              label={t('settings.payout.add.bank.account.holderName')}
              placeholder={t('settings.payout.add.bank.account.holderName')}
              variant="outlined"
              className={styles.formField}
            />
            <TextField
              name="bankName"
              label={t('settings.payout.add.bank.account.bankName')}
              placeholder={t('settings.payout.add.bank.account.bankName')}
              variant="outlined"
              className={styles.formField}
            />
            <TextField
              name="swift"
              label={t('settings.payout.add.bank.account.swift')}
              placeholder={t('settings.payout.add.bank.account.swift')}
              variant="outlined"
              className={styles.formField}
            />
            <TextField
              name="iban"
              label={t('settings.payout.add.bank.account.iban')}
              placeholder={t('settings.payout.add.bank.account.iban')}
              variant="outlined"
              className={styles.formField}
            />
            <TextField
              name="ibanConfirm"
              label={t('settings.payout.add.bank.account.ibanConfirm')}
              placeholder={t('settings.payout.add.bank.account.ibanConfirm')}
              variant="outlined"
              className={styles.formField}
            />
            <div className={styles.buttons}>
              <Link href={ROUTES.SETTINGS_PAYOUT} className={styles.backLink}>
                <NavigateBeforeIcon />
                {t('general.navigate.back')}
              </Link>
              <Button type="submit" color="primary" variant="contained">
                {t('settings.payout.add.bank.account.submit')}
              </Button>
            </div>
          </Form>
        )
      }
    </Formik>
  );
}

function validate(values: BankAccountValues) {
  const errors: FormikErrors<BankAccountValues> = {};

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
