import useI18n from 'i18n/use-i18n';
import { Formik, Form } from 'formik';
import React, { useState } from 'react';
import TextField from 'components/general/fields/text-field';
import Button from '@mui/material/Button';
import LinkButton from 'components/general/button/link-button';
import settingsStyles from 'components/settings/personal/settings-components.module.scss';
import styles from 'components/settings/personal/edit-name.module.scss';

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
    <section className={`${settingsStyles.settingsSection} ${editing ? settingsStyles.isEditing : ''}`}>
      <label className={settingsStyles.settingsLabel}>{t('settings.name')}</label>
      {
        !editing && (
          <>
            <span>{`${firstName} ${lastName}`}</span>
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
            initialValues={{ firstName, lastName }}
            onSubmit={values => onSubmit(values, setEditing)}
            onReset={() => setEditing(false)}
          >
            {() => (
              <Form>
                <TextField
                  name="firstName"
                  label={t('user.firstName')}
                  placeholder={t('user.firstName')}
                  className={styles.textField}
                />
                <TextField
                  name="lastName"
                  label={t('user.lastName')}
                  placeholder={t('user.lastName')}
                  className={styles.textField}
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

export default EditName;
