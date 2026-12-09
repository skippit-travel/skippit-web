import { useState } from 'react';
import { Formik, Form } from 'formik';
import useI18n from 'i18n/use-i18n';
import TextField from 'components/general/fields/text-field';
import SettingsRow, { SettingsActions } from 'components/settings/personal/settings-row';

export type EmailValues = { email: string };

type Props = {
  email?: string;
  error?: number;
  onSubmit: (values: EmailValues, setEditing: (editing: boolean) => void) => void;
  setError: (error: number | undefined) => void;
};

const EditEmail = ({ email = '', error, onSubmit, setError }: Props) => {
  const { t } = useI18n();
  const [editing, setEditing] = useState(false);
  return (
    <SettingsRow label={t('settings.email')} value={email} editing={editing} onEdit={() => setEditing(true)}>
      <Formik
        initialValues={{ email }}
        onSubmit={values => onSubmit(values, setEditing)}
        onReset={() => {
          setError(undefined);
          setEditing(false);
        }}
      >
        <Form noValidate className="flex flex-col gap-4">
          <TextField type="email" name="email" label={t('user.email')} autoComplete="email" />
          <SettingsActions error={error ? t(`settings.personal.email.${error}`) : undefined} />
        </Form>
      </Formik>
    </SettingsRow>
  );
};

export default EditEmail;
