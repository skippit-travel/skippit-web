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
import PlacesInput from 'components/general/places/places-input';
import { placeLabel } from 'utils/helpers/location-helpers';
import type { PlaceDef } from 'utils/shapes/commons/location-shapes';
import { controlClass } from 'components/general/inputs/control-class';
import { primaryButtonClass } from 'components/general/button/button-class';
import SettingsRow, { SettingsActions } from 'components/settings/personal/settings-row';

type Upload = ReturnType<typeof useUpload>;

type Props = {
  commons: { languages: SelectOption[] };
  profile: CrewListingView;
  editing?: string;
  setEditing: (value?: string) => void;
  onDropImage: Upload['onUpload'];
  onDeleteImage: Upload['onDelete'];
  onBioSubmit: (value: string) => void;
  onLanguagesSubmit: (value: OptionValue[]) => void;
  onDepartureAreasSubmit: (value: PlaceDef[]) => void;
  onCruisingAreasSubmit: (value: PlaceDef[]) => void;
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
  onDepartureAreasSubmit,
  onCruisingAreasSubmit,
  onPhoneSubmit,
  onBirthSubmit,
}: Props) => {
  const { t, formatDate } = useI18n();
  const [galleryPhotos, setGalleryPhotos] = useState(profile.galleryPhotos);
  const [bio, setBio] = useState(profile.bio);
  const [languages, setLanguages] = useState<OptionValue[]>(profile.languages.map(language => language.value));
  const [departureAreas, setDepartureAreas] = useState(profile.departureAreas);
  const [cruisingAreas, setCruisingAreas] = useState(profile.cruisingAreas);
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
        label={t('business.listing.profile.edit.departureAreas')}
        value={departureAreas.map(placeLabel).join(' · ')}
        editing={editing === 'departureAreas'}
        onEdit={() => setEditing('departureAreas')}
      >
        <EditForm
          onSubmit={() => departureAreas.length > 0 && onDepartureAreasSubmit(departureAreas)}
          onCancel={cancel(() => setDepartureAreas(profile.departureAreas))}
        >
          <PlacesInput
            value={departureAreas}
            onChange={setDepartureAreas}
            addLabel={t('listing.crew.profile.departure-areas.add')}
            error={departureAreas.length ? undefined : t('listing.crew.STEP_2.departureAreas.null')}
          />
        </EditForm>
      </SettingsRow>
      <SettingsRow
        label={t('business.listing.profile.edit.cruisingAreas')}
        value={cruisingAreas.map(placeLabel).join(' · ')}
        editing={editing === 'cruisingAreas'}
        onEdit={() => setEditing('cruisingAreas')}
      >
        <EditForm onSubmit={() => onCruisingAreasSubmit(cruisingAreas)} onCancel={cancel(() => setCruisingAreas(profile.cruisingAreas))}>
          <PlacesInput value={cruisingAreas} onChange={setCruisingAreas} addLabel={t('listing.crew.profile.cruising-areas.add')} />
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
