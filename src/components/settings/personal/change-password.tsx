import { useState } from 'react';
import { Formik, Form, type FormikErrors } from 'formik';
import useI18n from 'i18n/use-i18n';
import { parseDateOnly } from 'utils/date';
import TextField from 'components/general/fields/text-field';
import SettingsRow, { SettingsActions } from 'components/settings/personal/settings-row';

export type PasswordValues = { passwordOld: string; passwordNew: string; passwordRepeat: string };

function validate(values: PasswordValues) {
  const errors: FormikErrors<PasswordValues> = {};
  if (!values.passwordOld) errors.passwordOld = 'settings.change.password.old.required';
  if (!values.passwordNew) errors.passwordNew = 'settings.change.password.new.required';
  else if (values.passwordNew.length < 8) errors.passwordNew = 'settings.change.password.new.length';
  if (!values.passwordRepeat) errors.passwordRepeat = 'settings.change.password.repeat.required';
  else if (values.passwordNew !== values.passwordRepeat) errors.passwordRepeat = 'settings.change.password.repeat.match';
  return errors;
}

type Props = {
  lastChanged?: string;
  refused: boolean;
  onSubmit: (values: PasswordValues, setEditing: (editing: boolean) => void) => void;
  setRefused: (refused: boolean) => void;
};

const ChangePassword = ({ lastChanged, refused, onSubmit, setRefused }: Props) => {
  const { t, formatDate } = useI18n();
  const [editing, setEditing] = useState(false);
  return (
    <SettingsRow
      label={t('settings.change.password')}
      value={lastChanged ? t('settings.change.password.last', { date: formatDate(parseDateOnly(lastChanged), 'd MMM yyyy') }) : '••••••••'}
      editing={editing}
      onEdit={() => setEditing(true)}
    >
      <Formik
        initialValues={{ passwordOld: '', passwordNew: '', passwordRepeat: '' }}
        validate={validate}
        onSubmit={values => onSubmit(values, setEditing)}
        onReset={() => {
          setRefused(false);
          setEditing(false);
        }}
      >
        <Form noValidate className="flex flex-col gap-4">
          <TextField type="password" name="passwordOld" label={t('settings.change.password.old')} autoComplete="current-password" />
          <TextField type="password" name="passwordNew" label={t('settings.change.password.new')} autoComplete="new-password" />
          <TextField type="password" name="passwordRepeat" label={t('settings.change.password.repeat')} autoComplete="new-password" />
          <SettingsActions error={refused ? t('settings.change.password.old.wrong') : undefined} />
        </Form>
      </Formik>
    </SettingsRow>
  );
};

export default ChangePassword;
