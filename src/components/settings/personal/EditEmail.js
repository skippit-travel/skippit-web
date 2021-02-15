import PropTypes from 'prop-types';
import React, { useState } from 'react';
import { Formik, Form } from 'formik';
import { TextField } from 'components/general/fields';
import Button, { LinkButton } from 'components/general/button';
import styled from 'styled-components';
import { SettingsSection, SettingsLabel, SettingsEdit, SettingsButtons } from 'components/settings/personal/settings-styled';

const TextFieldSC = styled(TextField)`
  width: 100%;
`;

const EditEmail = ({ email, onSubmit, t }) => {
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
            onSubmit={onSubmit(setEditing)}
            onReset={() => setEditing(false)}
          >
            {() => (
              <Form>
                <TextFieldSC
                  name="email"
                  label={t('user.email')}
                  placeholder={t('user.email')}
                />
                <SettingsButtons>
                  <Button type="submit">Save</Button>
                  <Button type="reset" color="secondary">Cancel</Button>
                </SettingsButtons>
              </Form>
            )}
          </Formik>
        )
      }
    </SettingsSection>
  );
};

EditEmail.propTypes = {
  email: PropTypes.string,
  onSubmit: PropTypes.func.isRequired,
  t: PropTypes.func.isRequired,
};

EditEmail.defaultProps = {
  email: '',
};

export default EditEmail;
