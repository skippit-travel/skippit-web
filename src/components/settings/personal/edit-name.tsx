import { useState } from 'react';
import { Formik, Form } from 'formik';
import useI18n from 'i18n/use-i18n';
import TextField from 'components/general/fields/text-field';
import SettingsRow, { SettingsActions } from 'components/settings/personal/settings-row';

export type NameValues = { firstName: string; lastName: string };

type Props = {
  firstName?: string;
  lastName?: string;
  onSubmit: (values: NameValues, setEditing: (editing: boolean) => void) => void;
};

const EditName = ({ firstName = '', lastName = '', onSubmit }: Props) => {
  const { t } = useI18n();
  const [editing, setEditing] = useState(false);
  return (
    <SettingsRow label={t('settings.name')} value={`${firstName} ${lastName}`} editing={editing} onEdit={() => setEditing(true)}>
      <Formik initialValues={{ firstName, lastName }} onSubmit={values => onSubmit(values, setEditing)} onReset={() => setEditing(false)}>
        <Form noValidate className="flex flex-col gap-4">
          <div className="grid gap-4 sm:grid-cols-2">
            <TextField name="firstName" label={t('user.firstName')} autoComplete="given-name" />
            <TextField name="lastName" label={t('user.lastName')} autoComplete="family-name" />
          </div>
          <SettingsActions />
        </Form>
      </Formik>
    </SettingsRow>
  );
};

export default EditName;
