import { useState } from 'react';
import useI18n from 'i18n/useI18n';
import Link from 'components/general/link/Link';
import PhoneDef from 'utils/shapes/general/PhoneDef';
import { format, getMaxAllowedBirth } from 'utils/date';
import { UploadType } from 'utils/vars/commons/file-vars';
import TextInput from 'components/general/inputs/TextInput';
import PhoneInput from 'components/general/inputs/PhoneInput';
import Typography from 'components/general/typography/Typography';
import UploadGallery from 'components/general/photo/UploadGallery';
import { ListingSkipperDef } from 'utils/shapes/product/SkipperDef';
import EditSection from 'components/business/profile/edit/EditSection';
import DatePickerInput from 'components/general/inputs/DatePickerInput';
import AutocompleteEdit from 'components/business/profile/edit/AutocompleteEdit';
import styles from 'components/business/profile/edit/BusinessProfileEdit.module.css';

type Props = {
  commons: any;
  profile: ListingSkipperDef;
  editing?: string;
  setEditing: (value?: string) => void;
  onDropImage: (values: any) => any[];
  onDeleteImage: (id: number) => Promise<any>;
  onBioSubmit: (value: any) => void;
  onLanguagesSubmit: (value: any) => void;
  onAreaGroupSubmit: (value: any) => void;
  onTagsSubmit: (value: any) => void;
  onPhoneSubmit: (value: any) => void;
  onBirthSubmit: (value: any) => void;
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
  onAreaGroupSubmit,
  onTagsSubmit,
  onPhoneSubmit,
  onBirthSubmit,
}: Props) => {
  const { t } = useI18n();
  const [galleryPhotos, setGalleryPhotos] = useState(profile.galleryPhotos);
  const [bio, setBio] = useState(profile.bio);
  const [languages, setLanguages] = useState(profile.languages);
  const [areaGroups, setAreaGroups] = useState(profile.areaGroups);
  const [tags, setTags] = useState<any[]>(profile.tags);
  const [phone, setPhone] = useState<PhoneDef>(profile.phone);
  const [birthdate, setBirthdate] = useState<string | null>(profile.birthday ?? null);

  // const areaGroupsOptions = commons?.areaGroups
  //   .map(ag => ({ value: ag.id, label: t(ag.code) })) ?? [];

  function onDropImageLocal(acceptedFiles: File[]) {
    return onDropImage({
      owner: profile.id,
      uploadType: UploadType.GALLERY,
      files: acceptedFiles,
    })
      .forEach(p => p.then((res: any) => setGalleryPhotos(state => [...state, res.data])));
  }

  function onDeleteImageLocal(id: number) {
    return onDeleteImage(id)
      .then(() => setGalleryPhotos(state => state.filter(image => image.id !== id)));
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
          values={galleryPhotos ?? []}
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
        {
          editing !== 'bio' && (
            <Typography>{bio}</Typography>
          )
        }
        {
          editing === 'bio' && (
            <TextInput
              name="bio"
              label={t('business.listing.profile.edit.bio')}
              value={bio}
              onChange={e => setBio(e.target.value)}
              className={styles.bioField}
              multiline
            />
          )
        }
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
        {
          editing !== 'languages' && (
            languages?.map(lang => lang.label).join(', ')
          )
        }
        {
          editing === 'languages' && (
            <AutocompleteEdit
              values={languages}
              options={commons?.languages}
              onChange={value => setLanguages(value)}
            />
          )
        }
      </EditSection>
      <EditSection
        title={t('business.listing.profile.edit.workingAreas')}
        editing={editing === 'workingAreas'}
        onEdit={() => setEditing('workingAreas')}
        onDone={() => onAreaGroupSubmit(areaGroups)}
        onCancel={() => {
          setAreaGroups(profile.areaGroups);
          setEditing(undefined);
        }}
      >
        {
          editing !== 'workingAreas' && (
            areaGroups?.map(areaGroup => areaGroup.label).join(', ')
          )
        }
        {
          editing === 'workingAreas' && (
            <AutocompleteEdit
              values={areaGroups}
              options={commons.areaGroups}
              enableAllOption
              onChange={value => setAreaGroups(value)}
            />
          )
        }
      </EditSection>
      {/*<EditSection*/}
      {/*  title={t('business.listing.profile.edit.tags')}*/}
      {/*  editing={editing === 'tags'}*/}
      {/*  onEdit={() => setEditing('tags')}*/}
      {/*  onDone={() => onTagsSubmit(tags)}*/}
      {/*  onCancel={() => {*/}
      {/*    setTags(profile.tags);*/}
      {/*    setEditing(undefined);*/}
      {/*  }}*/}
      {/*>*/}
      {/*  {*/}
      {/*    editing !== 'tags' && (*/}
      {/*      tags?.map(tag => tag.label).join(', ')*/}
      {/*    )*/}
      {/*  }*/}
      {/*  {*/}
      {/*    editing === 'tags' && (*/}
      {/*      <AutocompleteEdit*/}
      {/*        values={tags}*/}
      {/*        options={commons?.tags}*/}
      {/*        enableAllOption*/}
      {/*        onChange={value => setTags(value)}*/}
      {/*      />*/}
      {/*    )*/}
      {/*  }*/}
      {/*</EditSection>*/}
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
        {
          editing !== 'phone' && (
            <div className={styles.phoneField}>
              <span>{`+${phone.dialCode}`}</span>
              <span>{phone.rawValue}</span>
            </div>
          )
        }
        {
          editing === 'phone' && (
            <PhoneInput
              name="phone"
              value={phone.value}
              onChange={(value: any, data: any) => {
                setPhone({
                  dialCode: data.dialCode,
                  rawValue: value.slice(data.dialCode.length),
                  value,
                });
              }}
            />
          )
        }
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
        {
          editing !== 'birth' && (
            <span>{format(new Date((birthdate as string)), 'PP')}</span>
          )
        }
        {
          editing === 'birth' && (
            <DatePickerInput
              name="birthday"
              value={birthdate}
              openTo="year"
              maxDate={getMaxAllowedBirth()}
              onChange={value => setBirthdate(value as string)}
            />
          )
        }
      </EditSection>
      <EditSection
        title={t('business.listing.profile.edit.licenceTypes')}
        editing={editing === 'licenceTypes'}
        onEdit={() => setEditing('licenceTypes')}
        tip={t('business.listing.profile.edit.licenceTypes.tip')}
        disableEditing
      >
        {
          profile?.licenceTypes?.map(licenceType => t(licenceType)).join(', ')
        }
      </EditSection>
      <EditSection
        title={t('business.listing.profile.edit.qualifications')}
        editing={editing === 'qualifications'}
        onEdit={() => setEditing('qualifications')}
        tip={t('business.listing.profile.edit.qualifications.tip')}
        disableEditing
      >
        {
          profile?.qualifications?.map(assoc => assoc.qualification?.title ?? assoc.other).join(', ')
        }
      </EditSection>
    </div>
  );
};

export default BusinessProfileEdit;
