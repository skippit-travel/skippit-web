import { useState } from 'react';
import useI18n from 'i18n/use-i18n';
import Link from 'next/link';
import PhoneDef from 'utils/shapes/general/phone-def';
import { format, getMaxAllowedBirth } from 'utils/date';
import { UploadType } from 'utils/vars/commons/file-vars';
import TextInput from 'components/general/inputs/text-input';
import PhoneInput from 'components/general/inputs/phone-input';
import Typography from '@mui/material/Typography';
import UploadGallery from 'components/general/photo/upload-gallery';
import type useUpload from 'hooks/file/use-upload';
import type { CrewListingView } from 'utils/transform/transform-crew-listing';
import type { EditOption } from 'components/business/profile/edit/autocomplete-edit';
import EditSection from 'components/business/profile/edit/edit-section';
import DatePickerInput from 'components/general/inputs/date-picker-input';
import AutocompleteEdit from 'components/business/profile/edit/autocomplete-edit';
import styles from 'components/business/profile/edit/business-profile-edit.module.scss';

type Upload = ReturnType<typeof useUpload>;

type Props = {
  commons: { languages: EditOption[]; regions: EditOption[] };
  profile: CrewListingView;
  editing?: string;
  setEditing: (value?: string) => void;
  onDropImage: Upload['onUpload'];
  onDeleteImage: Upload['onDelete'];
  onBioSubmit: (value: string) => void;
  onLanguagesSubmit: (value: EditOption[]) => void;
  onRegionSubmit: (value: EditOption[]) => void;
  onPhoneSubmit: (value: PhoneDef) => void;
  onBirthSubmit: (value: Date | null) => void;
};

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
  const { t } = useI18n();
  const [galleryPhotos, setGalleryPhotos] = useState(profile.galleryPhotos);
  const [bio, setBio] = useState(profile.bio);
  const [languages, setLanguages] = useState<EditOption[]>(profile.languages);
  const [regions, setRegions] = useState<EditOption[]>(profile.regions);
  const [phone, setPhone] = useState<PhoneDef>(profile.phone);
  const [birthdate, setBirthdate] = useState<Date | null>(profile.birthday);

  function onDropImageLocal(acceptedFiles: File[]) {
    return onDropImage({
      owner: profile.id,
      uploadType: UploadType.GALLERY,
      files: acceptedFiles,
    }).forEach(p => p.then(res => setGalleryPhotos(state => [...state, res.data])));
  }

  function onDeleteImageLocal(id: number) {
    return onDeleteImage(id).then(() => setGalleryPhotos(state => state.filter(image => image.id !== id)));
  }

  return (
    <div>
      <header className={styles.header}>
        <Link href={`/profiles/${profile?.id}`} className={styles.editLink}>
          {t('business.listing.profile.edit.view.profile')}
        </Link>
      </header>
      <EditSection
        title={t('business.listing.profile.edit.photos')}
        editing={editing === 'photos'}
        onEdit={() => setEditing('photos')}
        onDone={() => setEditing(undefined)}
        onCancel={() => setEditing(undefined)}
      >
        <UploadGallery
          values={galleryPhotos}
          onUpload={onDropImageLocal}
          onDelete={onDeleteImageLocal}
          disableEditing={editing !== 'photos'}
        />
      </EditSection>
      <EditSection
        title={t('business.listing.profile.edit.bio')}
        editing={editing === 'bio'}
        onEdit={() => setEditing('bio')}
        onDone={() => onBioSubmit(bio)}
        onCancel={() => {
          setBio(profile.bio);
          setEditing(undefined);
        }}
      >
        {editing !== 'bio' && <Typography>{bio}</Typography>}
        {editing === 'bio' && (
          <TextInput
            name="bio"
            label={t('business.listing.profile.edit.bio')}
            value={bio}
            onChange={e => setBio(e.target.value)}
            className={styles.bioField}
            multiline
          />
        )}
      </EditSection>
      <EditSection
        title={t('business.listing.profile.edit.languages')}
        editing={editing === 'languages'}
        onEdit={() => setEditing('languages')}
        onDone={() => onLanguagesSubmit(languages)}
        onCancel={() => {
          setLanguages(profile.languages);
          setEditing(undefined);
        }}
      >
        {editing !== 'languages' && languages.map(lang => lang.label).join(', ')}
        {editing === 'languages' && (
          <AutocompleteEdit values={languages} options={commons.languages} onChange={setLanguages} />
        )}
      </EditSection>
      <EditSection
        title={t('business.listing.profile.edit.workingAreas')}
        editing={editing === 'workingAreas'}
        onEdit={() => setEditing('workingAreas')}
        onDone={() => onRegionSubmit(regions)}
        onCancel={() => {
          setRegions(profile.regions);
          setEditing(undefined);
        }}
      >
        {editing !== 'workingAreas' && regions.map(region => region.label).join(', ')}
        {editing === 'workingAreas' && (
          <AutocompleteEdit values={regions} options={commons.regions} onChange={setRegions} enableAllOption />
        )}
      </EditSection>
      <EditSection
        title={t('business.listing.profile.edit.phone')}
        editing={editing === 'phone'}
        onEdit={() => setEditing('phone')}
        onDone={() => onPhoneSubmit(phone)}
        onCancel={() => {
          setPhone(profile.phone);
          setEditing(undefined);
        }}
      >
        {editing !== 'phone' && (
          <div className={styles.phoneField}>
            <span>{`+${phone.dialCode}`}</span>
            <span>{phone.rawValue}</span>
          </div>
        )}
        {editing === 'phone' && (
          <PhoneInput
            name="phone"
            value={phone.value}
            onChange={(value, data) => {
              setPhone({
                dialCode: data.dialCode,
                rawValue: value.slice(data.dialCode.length),
                value,
              });
            }}
          />
        )}
      </EditSection>
      <EditSection
        title={t('business.listing.profile.edit.birth')}
        editing={editing === 'birth'}
        onEdit={() => setEditing('birth')}
        onDone={() => onBirthSubmit(birthdate)}
        onCancel={() => {
          setBirthdate(profile.birthday);
          setEditing(undefined);
        }}
      >
        {editing !== 'birth' && !!birthdate && <span>{format(birthdate, 'PP')}</span>}
        {editing === 'birth' && (
          <DatePickerInput
            name="birthday"
            value={birthdate}
            openTo="year"
            maxDate={getMaxAllowedBirth()}
            onChange={value => value && setBirthdate(value)}
          />
        )}
      </EditSection>
      <EditSection
        title={t('business.listing.profile.edit.licenceTypes')}
        editing={editing === 'licenceTypes'}
        onEdit={() => setEditing('licenceTypes')}
        tip={t('business.listing.profile.edit.licenceTypes.tip')}
        disableEditing
      >
        {profile.licenceTypes.map(licenceType => t(licenceType)).join(', ')}
      </EditSection>
      <EditSection
        title={t('business.listing.profile.edit.qualifications')}
        editing={editing === 'qualifications'}
        onEdit={() => setEditing('qualifications')}
        tip={t('business.listing.profile.edit.qualifications.tip')}
        disableEditing
      >
        {profile.qualifications.map(assoc => assoc.qualification?.title ?? assoc.other).join(', ')}
      </EditSection>
    </div>
  );
};

export default BusinessProfileEdit;
