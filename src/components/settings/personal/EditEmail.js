import PropTypes from 'prop-types';
import React, { useState } from 'react';
import { Formik, Form } from 'formik';
import { TextField } from 'components/general/fields';
import Button, { LinkButton } from 'components/general/button';
import styled from 'styled-components';
import { SettingsSection, SettingsLabel, SettingsEdit, SettingsButtons, SettingsError } from 'components/settings/personal/settings-styled';

const TextFieldSC = styled(TextField)`
  && {
    width: 100%;
    margin-bottom: ${props => props.theme.space.small};
  }
`;

const EditEmail = ({ email, error, onSubmit, setError, t }) => {
  const [editing, setEditing] = useState(false);
  return (
    <SettingsSection $isEditing={editing}>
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
                <TextFieldSC
                  name="email"
                  label={t('user.email')}
                  placeholder={t('user.email')}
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

EditEmail.propTypes = {
  email: PropTypes.string,
  error: PropTypes.number,
  onSubmit: PropTypes.func.isRequired,
  setError: PropTypes.func.isRequired,
  t: PropTypes.func.isRequired,
};

EditEmail.defaultProps = {
  email: '',
  error: undefined,
};

export default EditEmail;
