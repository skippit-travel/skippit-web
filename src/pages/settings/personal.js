import { useState, useEffect } from 'react';
import useI18n from 'i18n/useI18n';
import { withAuth } from 'auth';
import useUpload from 'hooks/file/useUpload';
import { Backend, ajaxService } from 'actions';
import { UploadType } from 'utils/vars/commons/file-vars';
import LayoutDefault from 'components/layout/LayoutDefault';
import EditName from 'components/settings/personal/EditName';
import EditEmail from 'components/settings/personal/EditEmail';
import Breadcrumb from 'components/general/breadcrumb/Breadcrumb';
import UploadPhoto from 'components/settings/personal/UploadPhoto';
import ChangePassword from 'components/settings/personal/ChangePassword';
import { SIZE, getImageUrl, getUserPlaceholderImage } from 'utils/media-utils';
import styled from 'styled-components';

const SettingsPageSC = styled.div`
  width: 100%;
`;

const PersonalSettingsPage = () => {
  const { t } = useI18n();
  const [error, setError] = useState();
  const [settings, setSettings] = useState({});
  const [photo, setPhoto] = useState();
  const { onUpload, onDelete } = useUpload();

  useEffect(() => {
    ajaxService.get(Backend.SETTINGS_IMAGE)
      .then(res => setPhoto(res.data));
    ajaxService.get(Backend.SETTINGS_PERSONAL)
      .then(res => setSettings(res.data));
  }, []);

  function onUploadLocal(acceptedFiles) {
    onUpload({
      uploadType: UploadType.USER,
      files: acceptedFiles,
    })
      .forEach(p => p.then(res => setPhoto(res.data)));
  }

  function onDeleteLocal() {
    onDelete(photo?.id)
      .then(() => setPhoto(undefined));
  }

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
        <UploadPhoto
          value={getImageUrl(photo?.filename, SIZE.small)}
          placeholder={getUserPlaceholderImage().small}
          onUpload={onUploadLocal}
          onDelete={onDeleteLocal}
        />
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
