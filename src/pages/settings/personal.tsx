import withAuth from 'auth/withAuth';
import useSWR from 'swr';
import { useState } from 'react';
import useUpload from 'hooks/file/useUpload';
import api, { isAxiosError } from 'actions/api';
import { paths } from 'actions/paths';
import { UploadType } from 'utils/vars/commons/file-vars';
import { ImageDef } from 'utils/shapes/general/ImageShape';
import SettingsDef from 'utils/shapes/settings/SettingsDef';
import { getUserPlaceholderImage } from 'utils/media-utils';
import LayoutDefault from 'components/layout/LayoutDefault';
import EditName, { type NameValues } from 'components/settings/personal/EditName';
import EditEmail, { type EmailValues } from 'components/settings/personal/EditEmail';
import Breadcrumb from 'components/general/breadcrumb/Breadcrumb';
import UploadPhoto from 'components/settings/personal/UploadPhoto';
import ChangePassword, { type PasswordValues } from 'components/settings/personal/ChangePassword';
import styles from 'pages/settings/PersonalSettingsPage.module.scss';

type SetEditingDef = (editing: boolean) => void;

const PersonalSettingsPage = () => {
  const [error, setError] = useState<number>();
  const { data: settings = {}, mutate: mutateSettings } = useSWR<SettingsDef>(paths.settingsPersonal);
  const { data: photo, mutate: mutatePhoto } = useSWR<ImageDef | ''>(paths.settingsImage);
  const { onUpload, onDelete } = useUpload();

  function onUploadLocal(acceptedFiles: File[]) {
    onUpload({
      uploadType: UploadType.USER,
      files: acceptedFiles,
    }).forEach(p => p.then(res => mutatePhoto(res.data, { revalidate: false })));
  }

  function onDeleteLocal() {
    if (!photo) return;
    onDelete(photo.id).then(() => mutatePhoto('', { revalidate: false }));
  }

  function changeSuccess(setEditing: SetEditingDef) {
    mutateSettings().then(() => {
      setError(undefined);
      setEditing(false);
    });
  }

  function putName(values: NameValues, setEditing: SetEditingDef) {
    api.put(paths.settingsPersonalName, values).then(() => changeSuccess(setEditing));
  }

  function putEmail(values: EmailValues, setEditing: SetEditingDef) {
    api
      .put(paths.settingsPersonalEmail, values)
      .then(() => changeSuccess(setEditing))
      .catch(err => {
        if (!isAxiosError(err) || !err.response) throw err;
        setError(err.response.status);
      });
  }

  function putPassword(values: PasswordValues, setEditing: SetEditingDef) {
    api.put(paths.settingsPersonalPassword, values).then(() => changeSuccess(setEditing));
  }

  return (
    <LayoutDefault>
      <Breadcrumb />
      <div className={styles.container}>
        <UploadPhoto
          value={photo ? photo.small : undefined}
          placeholder={getUserPlaceholderImage().small}
          onUpload={onUploadLocal}
          onDelete={onDeleteLocal}
        />
        <EditName firstName={settings.firstName} lastName={settings.lastName} onSubmit={putName} />
        <EditEmail email={settings.email} error={error} onSubmit={putEmail} setError={setError} />
        <ChangePassword lastChanged={settings.passwordLastChanged} onSubmit={putPassword} />
      </div>
    </LayoutDefault>
  );
};

export default withAuth(PersonalSettingsPage);
