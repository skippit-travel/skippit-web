import { useState } from 'react';
import { Formik, Form, type FormikErrors } from 'formik';
import useI18n from 'i18n/use-i18n';
import TextField from 'components/general/fields/text-field';
import type SettingsDef from 'utils/shapes/settings/settings-def';
import SettingsRow, { SettingsActions } from 'components/settings/personal/settings-row';

export type EmailValues = { email: string; password: string };

type Props = {
  settings?: SettingsDef;
  error?: string;
  onSubmit: (values: EmailValues, setEditing: (editing: boolean) => void) => void;
  setError: (error: string | undefined) => void;
};

const EditEmail = ({ settings, error, onSubmit, setError }: Props) => {
  const { t } = useI18n();
  const [editing, setEditing] = useState(false);
  const { email = '', hasPassword } = settings ?? {};

  function validate(values: EmailValues) {
    const errors: FormikErrors<EmailValues> = {};
    if (hasPassword && !values.password) errors.password = 'settings.change.password.old.required';
    return errors;
  }

  return (
    <SettingsRow label={t('settings.email')} value={email} editing={editing} onEdit={settings && (() => setEditing(true))}>
      <Formik
        initialValues={{ email, password: '' }}
        validate={validate}
        onSubmit={values => onSubmit(values, setEditing)}
        onReset={() => {
          setError(undefined);
          setEditing(false);
        }}
      >
        <Form noValidate className="flex flex-col gap-4">
          <TextField type="email" name="email" label={t('user.email')} autoComplete="email" />
          {hasPassword && <TextField type="password" name="password" label={t('settings.change.password.old')} autoComplete="current-password" />}
          <SettingsActions error={error ? t(error) : undefined} />
        </Form>
      </Formik>
    </SettingsRow>
  );
};

export default EditEmail;
