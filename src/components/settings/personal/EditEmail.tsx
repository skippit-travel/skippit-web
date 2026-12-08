import { useState } from 'react';
import useI18n from 'i18n/useI18n';
import { Formik, Form } from 'formik';
import TextField from 'components/general/fields/TextField';
import Button from '@mui/material/Button';
import LinkButton from 'components/general/button/LinkButton';
import settingsStyles from 'components/settings/personal/settings-components.module.scss';
import styles from 'components/settings/personal/EditEmail.module.scss';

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
    <section className={`${settingsStyles.settingsSection} ${editing ? settingsStyles.isEditing : ''}`}>
      <label className={settingsStyles.settingsLabel}>{t('settings.email')}</label>
      {
        !editing && (
          <>
            <span>{email}</span>
            <div className={settingsStyles.settingsEdit}>
              <LinkButton
                type="button"
                onClick={() => setEditing(true)}
              >
                Edit
              </LinkButton>
            </div>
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
                <div className={settingsStyles.settingsButtons}>
                  { error && <span className={settingsStyles.settingsError}>{t(`settings.personal.email.${error}`)}</span> }
                  <Button type="submit">Save</Button>
                  <Button type="reset" color="error">Cancel</Button>
                </div>
              </Form>
            )}
          </Formik>
        )
      }
    </section>
  );
};

export default EditEmail;
