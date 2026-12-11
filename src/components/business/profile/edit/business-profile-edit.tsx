import { FormEvent, ReactNode, useState } from 'react';
import useI18n from 'i18n/use-i18n';
import PhoneDef from 'utils/shapes/general/phone-def';
import { getMaxAllowedBirth, parseDateOnly } from 'utils/date';
import { UploadType } from 'utils/vars/commons/file-vars';
import type useUpload from 'hooks/file/use-upload';
import type { CrewListingView } from 'utils/transform/transform-crew-listing';
import type { OptionValue, SelectOption } from 'components/general/inputs/select-input';
import PhoneInput from 'components/general/inputs/phone-input';
import DatePickerInput from 'components/general/inputs/date-picker-input';
import MultiSelectInput from 'components/general/inputs/multi-select-input';
import UploadGallery from 'components/general/photo/upload-gallery';
import { controlClass } from 'components/general/inputs/control-class';
import { primaryButtonClass } from 'components/general/button/button-class';
import SettingsRow, { SettingsActions } from 'components/settings/personal/settings-row';

type Upload = ReturnType<typeof useUpload>;

type Props = {
  commons: { languages: SelectOption[]; regions: SelectOption[] };
  profile: CrewListingView;
  editing?: string;
  setEditing: (value?: string) => void;
  onDropImage: Upload['onUpload'];
  onDeleteImage: Upload['onDelete'];
  onBioSubmit: (value: string) => void;
  onLanguagesSubmit: (value: OptionValue[]) => void;
  onRegionSubmit: (value: OptionValue[]) => void;
  onPhoneSubmit: (value: PhoneDef) => void;
  onBirthSubmit: (value: string | null) => void;
};

const EditForm = ({ onSubmit, onCancel, children }: { onSubmit: () => void; onCancel: () => void; children: ReactNode }) => (
  <form
    noValidate
    className="flex flex-col gap-4"
    onSubmit={(event: FormEvent) => {
      event.preventDefault();
      onSubmit();
    }}
    onReset={onCancel}
  >
    {children}
    <SettingsActions />
  </form>
);

const labelsOf = (options: SelectOption[], values: OptionValue[]) =>
  options.filter(option => values.includes(option.value)).map(option => option.label).join(', ');

const BusinessProfileEdit = ({
  commons,
  profile,
  editing,
  setEditing,
  onDropImage,
  onDeleteImage,
  onBioSubmit,
  onLanguagesSubmit,
  onRegionSubmit,
  onPhoneSubmit,
  onBirthSubmit,
}: Props) => {
  const { t, formatDate } = useI18n();
  const [galleryPhotos, setGalleryPhotos] = useState(profile.galleryPhotos);
  const [bio, setBio] = useState(profile.bio);
  const [languages, setLanguages] = useState<OptionValue[]>(profile.languages.map(language => language.value));
  const [regions, setRegions] = useState<OptionValue[]>(profile.regions.map(region => region.value));
  const [phone, setPhone] = useState<PhoneDef>(profile.phone);
  const [birthdate, setBirthdate] = useState(profile.birthday);

  const cancel = (reset: () => void) => () => {
    reset();
    setEditing(undefined);
  };

  function onDropImageLocal(acceptedFiles: File[]) {
    onDropImage({
      owner: profile.id,
      uploadType: UploadType.GALLERY,
      files: acceptedFiles,
      onUploaded: image => setGalleryPhotos(state => [...state, image]),
    });
  }

  function onDeleteImageLocal(id: number) {
    onDeleteImage(id, () => setGalleryPhotos(state => state.filter(image => image.id !== id)));
  }

  const tip = (html: string) => (
    <span className="mt-2 block text-sm [&_a]:font-semibold [&_a]:text-primary" dangerouslySetInnerHTML={{ __html: html }} />
  );

  return (
    <div className="divide-y divide-line rounded-panel border border-line font-sans">
      <SettingsRow
        label={t('business.listing.profile.edit.photos')}
        value={<UploadGallery values={galleryPhotos} onUpload={onDropImageLocal} onDelete={onDeleteImageLocal} disableEditing />}
        editing={editing === 'photos'}
        onEdit={() => setEditing('photos')}
      >
        <UploadGallery values={galleryPhotos} onUpload={onDropImageLocal} onDelete={onDeleteImageLocal} />
        <div className="flex justify-end">
          <button type="button" onClick={() => setEditing(undefined)} className={primaryButtonClass}>{t('settings.done')}</button>
        </div>
      </SettingsRow>
      <SettingsRow
        label={t('business.listing.profile.edit.bio')}
        value={<span className="whitespace-pre-line">{bio}</span>}
        editing={editing === 'bio'}
        onEdit={() => setEditing('bio')}
      >
        <EditForm onSubmit={() => onBioSubmit(bio)} onCancel={cancel(() => setBio(profile.bio))}>
          <textarea
            name="bio"
            aria-label={t('business.listing.profile.edit.bio')}
            rows={6}
            maxLength={1500}
            value={bio}
            onChange={event => setBio(event.target.value)}
            className={`${controlClass()} py-3`}
          />
        </EditForm>
      </SettingsRow>
      <SettingsRow
        label={t('business.listing.profile.edit.languages')}
        value={labelsOf(commons.languages, languages)}
        editing={editing === 'languages'}
        onEdit={() => setEditing('languages')}
      >
        <EditForm
          onSubmit={() => onLanguagesSubmit(languages)}
          onCancel={cancel(() => setLanguages(profile.languages.map(language => language.value)))}
        >
          <MultiSelectInput
            name="languages"
            placeholder={t('listing.crew.personal.language.select')}
            options={commons.languages}
            value={languages}
            onChange={setLanguages}
          />
        </EditForm>
      </SettingsRow>
      <SettingsRow
        label={t('business.listing.profile.edit.workingAreas')}
        value={labelsOf(commons.regions, regions)}
        editing={editing === 'workingAreas'}
        onEdit={() => setEditing('workingAreas')}
      >
        <EditForm onSubmit={() => onRegionSubmit(regions)} onCancel={cancel(() => setRegions(profile.regions.map(region => region.value)))}>
          <MultiSelectInput
            name="regions"
            placeholder={t('listing.crew.profile.working-area.select')}
            options={commons.regions}
            value={regions}
            onChange={setRegions}
            allOption
          />
        </EditForm>
      </SettingsRow>
      <SettingsRow
        label={t('business.listing.profile.edit.phone')}
        value={phone.dialCode ? `+${phone.dialCode} ${phone.rawValue}` : ''}
        editing={editing === 'phone'}
        onEdit={() => setEditing('phone')}
      >
        <EditForm onSubmit={() => onPhoneSubmit(phone)} onCancel={cancel(() => setPhone(profile.phone))}>
          <PhoneInput
            name="phone"
            value={phone.value}
            onChange={(value, data) => setPhone({ dialCode: data.dialCode, rawValue: value.slice(data.dialCode.length), value })}
          />
        </EditForm>
      </SettingsRow>
      <SettingsRow
        label={t('business.listing.profile.edit.birth')}
        value={birthdate ? formatDate(parseDateOnly(birthdate), 'd MMM yyyy') : ''}
        editing={editing === 'birth'}
        onEdit={() => setEditing('birth')}
      >
        <EditForm onSubmit={() => onBirthSubmit(birthdate)} onCancel={cancel(() => setBirthdate(profile.birthday))}>
          <DatePickerInput name="birthday" value={birthdate} maxDate={getMaxAllowedBirth()} onChange={setBirthdate} />
        </EditForm>
      </SettingsRow>
      <SettingsRow
        label={t('business.listing.profile.edit.licenceTypes')}
        value={(
          <>
            {profile.licenceTypes.map(licenceType => t(licenceType)).join(', ')}
            {tip(t('business.listing.profile.edit.licenceTypes.tip'))}
          </>
        )}
      />
      <SettingsRow
        label={t('business.listing.profile.edit.qualifications')}
        value={(
          <>
            {profile.qualifications.map(assoc => assoc.qualification?.title ?? assoc.other).join(', ')}
            {tip(t('business.listing.profile.edit.qualifications.tip'))}
          </>
        )}
      />
    </div>
  );
};

export default BusinessProfileEdit;
