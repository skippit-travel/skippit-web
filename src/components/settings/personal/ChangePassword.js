import PropTypes from 'prop-types';
import React, { useState } from 'react';
import { Formik, Form } from 'formik';
import { PasswordField } from 'components/general/fields';
import Button, { LinkButton } from 'components/general/button';
import { SettingsSection, SettingsLabel, SettingsEdit, SettingsButtons } from 'components/settings/personal/settings-styled';
import styled from 'styled-components';

const PasswordFieldSC = styled(PasswordField)`
  && {
    width: 100%;
    margin-bottom: ${props => props.theme.space.small};
  }
`;

function validate(values) {
  const errors = {};
  if (!values.passwordOld) errors.passwordOld = 'Enter old password!';
  if (!values.passwordNew) errors.passwordNew = 'Enter new password!';
  else if (values.passwordNew.length < 8) errors.passwordNew = 'Password should be at least 8 characters';
  if (!values.passwordRepeat) errors.passwordRepeat = 'Enter new password again!';
  if (values.passwordNew && values.passwordRepeat && values.passwordNew !== values.passwordRepeat) {
    errors.passwordRepeat = 'Passwords do not match';
  }
  return errors;
}

const ChangePassword = ({ lastChanged, onSubmit, t }) => {
  const [editing, setEditing] = useState(false);
  return (
    <SettingsSection $isEditing={editing}>
      <SettingsLabel>{t('settings.change.password')}</SettingsLabel>
      {
        !editing && (
          <>
            <span>{`${t('settings.change.password.last')}: ${lastChanged}`}</span>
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
                <PasswordFieldSC
                  type="password"
                  name="passwordOld"
                  label={t('settings.change.password.old')}
                  placeholder={t('settings.change.password.old')}
                />
                <PasswordFieldSC
                  type="password"
                  name="passwordNew"
                  label={t('settings.change.password.new')}
                  placeholder={t('settings.change.password.new')}
                />
                <PasswordFieldSC
                  type="password"
                  name="passwordRepeat"
                  label={t('settings.change.password.repeat')}
                  placeholder={t('settings.change.password.repeat')}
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

ChangePassword.propTypes = {
  lastChanged: PropTypes.string,
  onSubmit: PropTypes.func.isRequired,
  t: PropTypes.func.isRequired,
};

ChangePassword.defaultProps = {
  lastChanged: '',
};

export default ChangePassword;
