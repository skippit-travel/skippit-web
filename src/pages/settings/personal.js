import { useState, useEffect } from 'react';
import useI18n from 'i18n/useI18n';
import { withAuth } from 'auth';
import { Backend, ajaxService } from 'actions';
import LayoutDefault from 'components/layout/LayoutDefault';
import EditName from 'components/settings/personal/EditName';
import EditEmail from 'components/settings/personal/EditEmail';
import Typography from 'components/general/typography/Typography';
import Breadcrumb from 'components/general/breadcrumb/Breadcrumb';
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

  function changeSuccess(setEditing) {
    ajaxService.get(Backend.SETTINGS_PERSONAL)
      .then(res => {
        setSettings(res.data);
        setError(undefined);
        setEditing(false);
      });
  }

  function putName(values, setEditing) {
    ajaxService.put(Backend.SETTINGS_PERSONAL_NAME, values)
      .then(() => changeSuccess(setEditing));
  }

  function putEmail(values, setEditing) {
    ajaxService.put(Backend.SETTINGS_PERSONAL_EMAIL, values)
      .then(() => changeSuccess(setEditing))
      .catch(err => setError(err.response.status));
  }

  function putPassword(values, setEditing) {
    ajaxService.put(Backend.SETTINGS_PERSONAL_PASSWORD, values)
      .then(() => changeSuccess(setEditing));
  }

  return (
    <LayoutDefault>
      <Breadcrumb />
      <SettingsPageSC>
        <Typography variant="h4">{t('settings.personal.security.title')}</Typography>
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
