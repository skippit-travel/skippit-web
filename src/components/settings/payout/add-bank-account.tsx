import { Formik, Form, type FormikErrors } from 'formik';
import { isValidIBAN, isValidBIC } from 'ibantools';
import useI18n from 'i18n/use-i18n';
import ROUTES from 'utils/vars/routes';
import PayoutType from 'utils/vars/payout-type';
import FormActions from 'components/settings/form-actions';
import TextField from 'components/general/fields/text-field';

const InitialData = {
  type: PayoutType.BANK_ACCOUNT,
  holderName: '',
  bankName: '',
  swift: '',
  iban: '',
  ibanConfirm: '',
};

export type BankAccountValues = typeof InitialData;

function validate(values: BankAccountValues) {
  const errors: FormikErrors<BankAccountValues> = {};
  if (!values.holderName) errors.holderName = 'settings.payout.add.bank.account.holderName.required';
  if (!values.bankName) errors.bankName = 'settings.payout.add.bank.account.bankName.required';
  if (!values.swift) errors.swift = 'settings.payout.add.bank.account.swift.required';
  else if (!isValidBIC(values.swift)) errors.swift = 'settings.payout.add.bank.account.swift.invalid';
  if (!values.iban) errors.iban = 'settings.payout.add.bank.account.iban.required';
  else if (!isValidIBAN(values.iban)) errors.iban = 'settings.payout.add.bank.account.iban.invalid';
  if (values.iban !== values.ibanConfirm) errors.ibanConfirm = 'settings.payout.add.bank.account.ibanConfirm.match';
  return errors;
}

const AddBankAccount = ({ onSubmit }: { onSubmit: (values: BankAccountValues) => void }) => {
  const { t } = useI18n();
  return (
    <Formik initialValues={InitialData} onSubmit={onSubmit} validate={validate}>
      <Form noValidate className="flex flex-col gap-4">
        <TextField name="holderName" label={t('settings.payout.add.bank.account.holderName')} autoComplete="name" />
        <TextField name="bankName" label={t('settings.payout.add.bank.account.bankName')} />
        <div className="grid gap-4 sm:grid-cols-2">
          <TextField name="iban" label={t('settings.payout.add.bank.account.iban')} />
          <TextField name="ibanConfirm" label={t('settings.payout.add.bank.account.ibanConfirm')} />
        </div>
        <TextField name="swift" label={t('settings.payout.add.bank.account.swift')} className="sm:max-w-xs" />
        <FormActions backHref={ROUTES.SETTINGS_PAYOUT} submitLabel={t('settings.payout.add.bank.account.submit')} />
      </Form>
    </Formik>
  );
};

export default AddBankAccount;
