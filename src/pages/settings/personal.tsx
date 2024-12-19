import { withAuth } from 'auth';
import useI18n from 'i18n/useI18n';
import { useState, useEffect } from 'react';
import useUpload from 'hooks/file/useUpload';
import { Backend, ajaxService } from 'actions';
import { UploadType } from 'utils/vars/commons/file-vars';
import { ImageDef } from 'utils/shapes/general/ImageShape';
import SettingsDef from 'utils/shapes/settings/SettingsDef';
import { getUserPlaceholderImage } from 'utils/media-utils';
import LayoutDefault from 'components/layout/LayoutDefault';
import EditName from 'components/settings/personal/EditName';
import EditEmail from 'components/settings/personal/EditEmail';
import Breadcrumb from 'components/general/breadcrumb/Breadcrumb';
import UploadPhoto from 'components/settings/personal/UploadPhoto';
import ChangePassword from 'components/settings/personal/ChangePassword';
import styles from 'pages/settings/PersonalSettingsPage.module.css';

type SetEditingDef = (editing: boolean) => void;

const PersonalSettingsPage = () => {
  const { t } = useI18n();
  const [error, setError] = useState();
  const [settings, setSettings] = useState<SettingsDef>({});
  const [photo, setPhoto] = useState<ImageDef>();
  const { onUpload, onDelete } = useUpload();

  useEffect(() => {
    ajaxService.get(Backend.SETTINGS_IMAGE)
      .then(res => setPhoto(res.data));
    ajaxService.get(Backend.SETTINGS_PERSONAL)
      .then(res => setSettings(res.data));
  }, []);

  function onUploadLocal(acceptedFiles: File[]) {
    onUpload({
      uploadType: UploadType.USER,
      files: acceptedFiles,
    })
      .forEach(p => p.then(res => setPhoto(res.data)));
  }

  function onDeleteLocal() {
    if (!photo) return;
    onDelete(photo.id)
      .then(() => setPhoto(undefined));
  }

  function changeSuccess(setEditing: SetEditingDef) {
    ajaxService.get(Backend.SETTINGS_PERSONAL)
      .then(res => {
        setSettings(res.data);
        setError(undefined);
        setEditing(false);
      });
  }

  function putName(values: any, setEditing: SetEditingDef) {
    ajaxService.put(Backend.SETTINGS_PERSONAL_NAME, values)
      .then(() => changeSuccess(setEditing));
  }

  function putEmail(values: any, setEditing: SetEditingDef) {
    ajaxService.put(Backend.SETTINGS_PERSONAL_EMAIL, values)
      .then(() => changeSuccess(setEditing))
      .catch(err => setError(err.response.status));
  }

  function putPassword(values: any, setEditing: SetEditingDef) {
    ajaxService.put(Backend.SETTINGS_PERSONAL_PASSWORD, values)
      .then(() => changeSuccess(setEditing));
  }

  return (
    <LayoutDefault>
      <Breadcrumb />
      <div className={styles.container}>
        <UploadPhoto
          value={photo?.small}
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
      </div>
    </LayoutDefault>
  );
};

export default withAuth(PersonalSettingsPage);
