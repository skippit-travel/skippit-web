import withAuth from 'auth/with-auth';
import useSWR from 'swr';
import { useState } from 'react';
import useUpload from 'hooks/file/use-upload';
import api, { isAxiosError } from 'actions/api';
import { paths } from 'actions/paths';
import { UploadType } from 'utils/vars/commons/file-vars';
import { ImageDef } from 'utils/shapes/general/image-shape';
import SettingsDef from 'utils/shapes/settings/settings-def';
import { getUserPlaceholderImage } from 'utils/media-utils';
import useI18n from 'i18n/use-i18n';
import SettingsLayout from 'components/settings/settings-layout';
import EditName, { type NameValues } from 'components/settings/personal/edit-name';
import EditEmail, { type EmailValues } from 'components/settings/personal/edit-email';
import UploadPhoto from 'components/settings/personal/upload-photo';
import ChangePassword, { type PasswordValues } from 'components/settings/personal/change-password';
import { useNotification } from 'components/general/notification';

function emailErrorKey({ status, data }: { status: number; data?: { error?: string } }) {
  if (status === 409) return 'settings.personal.email.409';
  if (data?.error === 'error.email.change.password.not.match') return 'settings.change.password.old.wrong';
  return 'settings.personal.save.failed';
}

type SetEditingDef = (editing: boolean) => void;

const PersonalSettingsPage = () => {
  const { t } = useI18n();
  const { notifyError } = useNotification();
  const [emailError, setEmailError] = useState<string>();
  const [passwordRefused, setPasswordRefused] = useState(false);
  const { data: settings = {}, mutate: mutateSettings } = useSWR<SettingsDef>(paths.settingsPersonal);
  const { data: photo, mutate: mutatePhoto } = useSWR<ImageDef | ''>(paths.settingsImage);
  const { onUpload, onDelete } = useUpload();

  function onUploadLocal(acceptedFiles: File[]) {
    onUpload({
      uploadType: UploadType.USER,
      files: acceptedFiles,
      onUploaded: image => mutatePhoto(image, { revalidate: false }),
    });
  }

  function onDeleteLocal() {
    if (!photo) return;
    onDelete(photo.id, () => mutatePhoto('', { revalidate: false }));
  }

  function changeSuccess(setEditing: SetEditingDef) {
    mutateSettings().then(() => {
      setEmailError(undefined);
      setEditing(false);
    });
  }

  function notifySaveFailed() {
    notifyError('settings.personal.save.failed');
  }

  function putName(values: NameValues, setEditing: SetEditingDef) {
    api
      .put(paths.settingsPersonalName, values)
      .then(() => changeSuccess(setEditing))
      .catch(notifySaveFailed);
  }

  function putEmail(values: EmailValues, setEditing: SetEditingDef) {
    setEmailError(undefined);
    api
      .put(paths.settingsPersonalEmail, values)
      .then(() => changeSuccess(setEditing))
      .catch(err => {
        if (!isAxiosError(err) || !err.response) {
          notifySaveFailed();
          return;
        }
        setEmailError(emailErrorKey(err.response));
      });
  }

  function putPassword(values: PasswordValues, setEditing: SetEditingDef) {
    api
      .put(paths.settingsPersonalPassword, values)
      .then(() => {
        setPasswordRefused(false);
        changeSuccess(setEditing);
      })
      .catch(err => {
        if (isAxiosError(err) && err.response?.status === 400) setPasswordRefused(true);
        else notifySaveFailed();
      });
  }

  return (
    <SettingsLayout title={t('settings.personal.security.title')}>
      <div className="flex flex-col divide-y divide-line rounded-panel border border-line">
        <div className="p-1 sm:p-2">
          <UploadPhoto
            value={photo ? photo.small : undefined}
            placeholder={getUserPlaceholderImage().small}
            onUpload={onUploadLocal}
            onDelete={onDeleteLocal}
          />
        </div>
        <EditName firstName={settings.firstName} lastName={settings.lastName} onSubmit={putName} />
        <EditEmail
          email={settings.email}
          hasPassword={settings.hasPassword}
          error={emailError}
          onSubmit={putEmail}
          setError={setEmailError}
        />
        <ChangePassword
          lastChanged={settings.passwordLastChanged}
          refused={passwordRefused}
          onSubmit={putPassword}
          setRefused={setPasswordRefused}
        />
      </div>
    </SettingsLayout>
  );
};

export default withAuth(PersonalSettingsPage);
