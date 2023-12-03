import PropTypes from 'prop-types';
import React, { useState } from 'react';
import { Formik, Form } from 'formik';
import { TextField } from 'components/general/fields';
import Button, { LinkButton } from 'components/general/button';
import { SettingsSection, SettingsLabel, SettingsEdit, SettingsButtons } from 'components/settings/personal/settings-styled';
import styled from 'styled-components';

const TextFieldSC = styled(TextField)`
  &.MuiTextField-root {
    width: 100%;
    margin-bottom: ${props => props.theme.space.small};
  }
  // && {
  //   width: 100%;
  //   margin-bottom: ${props => props.theme.space.small};
  // }
`;

const EditName = ({ firstName, lastName, onSubmit, t }) => {
  const [editing, setEditing] = useState(false);
  return (
    <SettingsSection $isEditing={editing}>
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
                <TextFieldSC
                  name="firstName"
                  label={t('user.firstName')}
                  placeholder={t('user.firstName')}
                />
                <TextFieldSC
                  name="lastName"
                  label={t('user.lastName')}
                  placeholder={t('user.lastName')}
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

EditName.propTypes = {
  firstName: PropTypes.string,
  lastName: PropTypes.string,
  onSubmit: PropTypes.func.isRequired,
  t: PropTypes.func.isRequired,
};

EditName.defaultProps = {
  firstName: '',
  lastName: '',
};

export default EditName;
