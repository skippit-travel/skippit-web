import useI18n from 'i18n/useI18n';
import { Formik, Form } from 'formik';
import React, { useState } from 'react';
import { TextField } from 'components/general/fields';
import Button, { LinkButton } from 'components/general/button';
import { SettingsSection, SettingsLabel, SettingsEdit, SettingsButtons } from 'components/settings/personal/settings-styled';
import styles from 'components/settings/personal/EditName.module.css';

type Props = {
  firstName?: string;
  lastName?: string;
  onSubmit: (values: any, setEditing: (editing: boolean) => void) => void;
};

const EditName = ({ firstName = '', lastName = '', onSubmit }: Props) => {
  const { t } = useI18n();
  const [editing, setEditing] = useState(false);
  return (
    <SettingsSection isEditing={editing}>
      <SettingsLabel>{t('settings.name')}</SettingsLabel>
      {
        !editing && (
          <>
            <span>{`${firstName} ${lastName}`}</span>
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
                <SettingsButtons>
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

export default EditName;
