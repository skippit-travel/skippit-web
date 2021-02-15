import { useState, useEffect, useCallback } from 'react';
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
  const [me, setMe] = useState({});

  useEffect(() => {
    ajaxService.get(Backend.ME_SETTINGS)
      .then(res => setMe(res.data));
  }, []);

  const changeSuccess = useCallback((jwt, setEditing) => {
    AuthUtils.load({ access_token: jwt.access_token, id_token: jwt.id_token });
    ajaxService.get(Backend.ME_SETTINGS)
      .then(res => {
        setMe(res.data);
        setEditing(false);
      });
  }, []);

  const putName = useCallback(setEditing => values => ajaxService.put(Backend.ME_NAME, values)
    .then(res => changeSuccess(res.data, setEditing)), []);

  const putEmail = useCallback(setEditing => values => ajaxService.put(Backend.ME_EMAIL, values)
    .then(res => changeSuccess(res.data, setEditing)), []);

  const putPassword = useCallback(setEditing => values => ajaxService.put(Backend.ME_PASSWORD, values)
    .then(res => changeSuccess(res.data, setEditing)), []);

  return (
    <LayoutDefault>
      <SettingsPageSC>
        <h1>{t('settings.title')}</h1>
        <EditName
          firstName={me.firstName}
          lastName={me.lastName}
          onSubmit={putName}
          t={t}
        />
        <EditEmail
          email={me.email}
          onSubmit={putEmail}
          t={t}
        />
        <ChangePassword
          lastChanged={me.passwordLastChanged}
          onSubmit={putPassword}
          t={t}
        />
      </SettingsPageSC>
    </LayoutDefault>
  );
};

export default withAuth(PersonalSettingsPage);
