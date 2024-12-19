import { useState } from 'react';
import useI18n from 'i18n/useI18n';
import { Formik, Form } from 'formik';
import { TextField } from 'components/general/fields';
import Button, { LinkButton } from 'components/general/button';
import { SettingsSection, SettingsLabel, SettingsEdit, SettingsButtons, SettingsError } from 'components/settings/personal/settings-styled';
import styles from 'components/settings/personal/EditEmail.module.css';

type Props = {
  email?: string;
  error?: number;
  onSubmit: (values: any, setEditing: (editing: boolean) => void) => void;
  setError: (error: any) => void;
};

const EditEmail = ({ email = '', error, onSubmit, setError }: Props) => {
  const { t } = useI18n();
  const [editing, setEditing] = useState(false);
  return (
    <SettingsSection isEditing={editing}>
      <SettingsLabel>{t('settings.email')}</SettingsLabel>
      {
        !editing && (
          <>
            <span>{email}</span>
            <SettingsEdit>
              <LinkButton
                type="button"
                onClick={() => setEditing(true)}
              >
                Edit
              </LinkButton>
            </SettingsEdit>
          </>
        )
      }
      {
        editing && (
          <Formik
            initialValues={{ email }}
            onSubmit={values => onSubmit(values, setEditing)}
            onReset={() => {
              setError(undefined);
              setEditing(false);
            }}
          >
            {() => (
              <Form>
                <TextField
                  name="email"
                  label={t('user.email')}
                  placeholder={t('user.email')}
                  className={styles.textField}
                />
                <SettingsButtons>
                  { error && <SettingsError>{t(`settings.personal.email.${error}`)}</SettingsError> }
                  <Button type="submit">Save</Button>
                  <Button type="reset" color="error">Cancel</Button>
                </SettingsButtons>
              </Form>
            )}
          </Formik>
        )
      }
    </SettingsSection>
  );
};

export default EditEmail;
