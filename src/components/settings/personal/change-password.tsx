import { useState } from 'react';
import useI18n from 'i18n/use-i18n';
import { Formik, Form, type FormikErrors } from 'formik';
import TextField from 'components/general/fields/text-field';
import Button from '@mui/material/Button';
import LinkButton from 'components/general/button/link-button';
import settingsStyles from 'components/settings/personal/settings-components.module.scss';
import styles from 'components/settings/personal/change-password.module.scss';

export type PasswordValues = { passwordOld: string; passwordNew: string; passwordRepeat: string };

function validate(values: PasswordValues) {
  const errors: FormikErrors<PasswordValues> = {};
  if (!values.passwordOld) errors.passwordOld = 'Enter old password!';
  if (!values.passwordNew) errors.passwordNew = 'Enter new password!';
  else if (values.passwordNew.length < 8) errors.passwordNew = 'Password should be at least 8 characters';
  if (!values.passwordRepeat) errors.passwordRepeat = 'Enter new password again!';
  if (values.passwordNew && values.passwordRepeat && values.passwordNew !== values.passwordRepeat) {
    errors.passwordRepeat = 'Passwords do not match';
  }
  return errors;
}

type Props = {
  lastChanged?: string;
  onSubmit: (values: PasswordValues, setEditing: (editing: boolean) => void) => void;
};

const ChangePassword = ({ lastChanged = '', onSubmit }: Props) => {
  const { t } = useI18n();
  const [editing, setEditing] = useState(false);
  return (
    <section className={`${settingsStyles.settingsSection} ${editing ? settingsStyles.isEditing : ''}`}>
      <label className={settingsStyles.settingsLabel}>{t('settings.change.password')}</label>
      {
        !editing && (
          <>
            <span>{`${t('settings.change.password.last')}: ${lastChanged}`}</span>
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
            initialValues={{
              passwordOld: '',
              passwordNew: '',
              passwordRepeat: '',
            }}
            validate={validate}
            onSubmit={values => onSubmit(values, setEditing)}
            onReset={() => setEditing(false)}
          >
            {() => (
              <Form>
                <TextField
                  type="password"
                  name="passwordOld"
                  label={t('settings.change.password.old')}
                  placeholder={t('settings.change.password.old')}
                  className={styles.passwordField}
                />
                <TextField
                  type="password"
                  name="passwordNew"
                  label={t('settings.change.password.new')}
                  placeholder={t('settings.change.password.new')}
                  className={styles.passwordField}
                />
                <TextField
                  type="password"
                  name="passwordRepeat"
                  label={t('settings.change.password.repeat')}
                  placeholder={t('settings.change.password.repeat')}
                  className={styles.passwordField}
                />
                <div className={settingsStyles.settingsButtons}>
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

export default ChangePassword;
