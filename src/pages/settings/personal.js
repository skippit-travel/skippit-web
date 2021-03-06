import { useState, useEffect } from 'react';
import useI18n from 'i18n/useI18n';
import { AuthUtils, withAuth } from 'auth';
import { Backend, ajaxService } from 'actions';
import LayoutDefault from 'components/layout/LayoutDefault';
import EditName from 'components/settings/personal/EditName';
import EditEmail from 'components/settings/personal/EditEmail';
import ChangePassword from 'components/settings/personal/ChangePassword';
import styled from 'styled-components';

const SettingsPageSC = styled.div`
  width: 100%;
`;

const PersonalSettingsPage = () => {
  const { t } = useI18n();
  const [error, setError] = useState();
  const [settings, setSettings] = useState({});

  useEffect(() => {
    ajaxService.get(Backend.SETTINGS_PERSONAL)
      .then(res => setSettings(res.data));
  }, []);

  function changeSuccess(jwt, setEditing) {
    AuthUtils.load({ access_token: jwt.access_token, id_token: jwt.id_token });
    ajaxService.get(Backend.SETTINGS_PERSONAL)
      .then(res => {
        setSettings(res.data);
        setError(undefined);
        setEditing(false);
      });
  }

  function putName(values, setEditing) {
    ajaxService.put(Backend.SETTINGS_PERSONAL_NAME, values)
      .then(res => changeSuccess(res.data, setEditing));
  }

  function putEmail(values, setEditing) {
    ajaxService.put(Backend.SETTINGS_PERSONAL_EMAIL, values)
      .then(res => changeSuccess(res.data, setEditing))
      .catch(err => setError(err.response.status));
  }

  function putPassword(values, setEditing) {
    ajaxService.put(Backend.SETTINGS_PERSONAL_PASSWORD, values)
      .then(res => changeSuccess(res.data, setEditing));
  }

  return (
    <LayoutDefault>
      <SettingsPageSC>
        <h1>{t('settings.title')}</h1>
        <EditName
          firstName={settings.firstName}
          lastName={settings.lastName}
          onSubmit={putName}
          t={t}
        />
        <EditEmail
          email={settings.email}
          error={error}
          onSubmit={putEmail}
          setError={setError}
          t={t}
        />
        <ChangePassword
          lastChanged={settings.passwordLastChanged}
          onSubmit={putPassword}
          t={t}
        />
      </SettingsPageSC>
    </LayoutDefault>
  );
};

export default withAuth(PersonalSettingsPage);
