import PropTypes from 'prop-types';
import { useState } from 'react';
import { format, getMaxAllowedBirth } from 'utils/date';
import { UploadType } from 'utils/vars/commons/file-vars';
import Link from 'components/general/link/Link';
import TextInput from 'components/general/inputs/TextInput';
import PhoneInput from 'components/general/inputs/PhoneInput';
import DatePickerInput from 'components/general/inputs/DatePickerInput';
import Typography from 'components/general/typography/Typography';
import EditSection from 'components/business/profile/edit/EditSection';
import UploadGallery from 'components/general/photo/UploadGallery';
import AutocompleteEdit from 'components/business/profile/edit/AutocompleteEdit';
import styled from 'styled-components';

const HeaderSC = styled.header`
  display: flex;
  justify-content: flex-end;
  margin-bottom: ${({ theme }) => theme.space.small};
`;
const EditLink = styled(Link)`
  display: flex;
  align-items: center;
  text-decoration: none;
  padding: 5px 15px;
  border-radius: 4px;
  color: white; 
  background-color: #28282a;
  box-shadow: 0 3px 1px -2px rgb(0 0 0 / 20%),
              0 2px 2px 0px rgb(0 0 0 / 14%),
              0 1px 5px 0px rgb(0 0 0 / 12%);
  transition: background-color 250ms cubic-bezier(0.4, 0, 0.2, 1) 0ms,
              box-shadow 250ms cubic-bezier(0.4, 0, 0.2, 1) 0ms,
              border-color 250ms cubic-bezier(0.4, 0, 0.2, 1) 0ms,
              color 250ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;
  &:hover {
    background-color: #303f9f;
  }
`;
const BioFieldSC = styled(TextInput)`
  width: 100%;
`;
const PhoneSC = styled.div`
  display: flex;
  gap: ${({ theme }) => theme.space.xxxsmall};
`;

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
  t,
}) => {
  const [galleryPhotos, setGalleryPhotos] = useState(profile.galleryPhotos);
  const [bio, setBio] = useState(profile.bio);
  const [languages, setLanguages] = useState(profile.languages);
  const [areaGroups, setAreaGroups] = useState(profile.areaGroups.map(ag => ({ value: ag.id, label: t(ag.code) })));
  const [tags, setTags] = useState(profile.tags);
  const [phone, setPhone] = useState(profile.phone);
  const [birthdate, setBirthdate] = useState(profile.birthday ?? null);

  const areaGroupsOptions = commons?.areaGroups
    .map(ag => ({ value: ag.id, label: t(ag.code) })) ?? [];

  function onDropImageLocal(acceptedFiles) {
    return onDropImage({
      uploadType: UploadType.ACCOUNT,
      files: acceptedFiles,
    })
      .forEach(p => p.then(res => setGalleryPhotos(state => [...state, res.data])));
  }

  function onDeleteImageLocal(id) {
    return onDeleteImage(id)
      .then(() => setGalleryPhotos(state => state.filter(image => image.id !== id)));
  }

  return (
    <div>
      <HeaderSC>
        <EditLink href={`/profiles/${profile?.id}`}>
          {t('business.listing.profile.edit.view.profile')}
        </EditLink>
      </HeaderSC>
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
          t={t}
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
            <BioFieldSC
              name="bio"
              label={t('business.listing.profile.edit.bio')}
              value={bio}
              onChange={e => setBio(e.target.value)}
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
            languages?.map(lang => lang.description).join(', ')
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
          setAreaGroups(profile.areaGroups.map(ag => ({ value: ag.id, label: t(ag.code) })));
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
              labelKey="label"
              valueKey="value"
              options={areaGroupsOptions}
              onChange={value => setAreaGroups(value)}
            />
          )
        }
      </EditSection>
      <EditSection
        title={t('business.listing.profile.edit.tags')}
        editing={editing === 'tags'}
        onEdit={() => setEditing('tags')}
        onDone={() => onTagsSubmit(tags)}
        onCancel={() => {
          setTags(profile.tags);
          setEditing(undefined);
        }}
      >
        {
          editing !== 'tags' && (
            tags?.map(tag => tag.title).join(', ')
          )
        }
        {
          editing === 'tags' && (
            <AutocompleteEdit
              values={tags}
              labelKey="title"
              options={commons?.tags}
              onChange={value => setTags(value)}
            />
          )
        }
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
        {
          editing !== 'phone' && (
            <PhoneSC>
              <span>{`+${phone.dialCode}`}</span>
              <span>{phone.rawValue}</span>
            </PhoneSC>
          )
        }
        {
          editing === 'phone' && (
            <PhoneInput
              name="phone"
              variant="outlined"
              value={phone.value}
              onChange={(value, data) => {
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
            <span>{format(new Date(birthdate), 'PP')}</span>
          )
        }
        {
          editing === 'birth' && (
            <DatePickerInput
              name="birthday"
              value={birthdate}
              clearable
              autoOk
              openTo="year"
              maxDate={getMaxAllowedBirth()}
              onChange={value => setBirthdate(value)}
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

BusinessProfileEdit.propTypes = {
  commons: PropTypes.object.isRequired,
  profile: PropTypes.object.isRequired,
  editing: PropTypes.string,
  setEditing: PropTypes.func.isRequired,
  onDropImage: PropTypes.func.isRequired,
  onDeleteImage: PropTypes.func.isRequired,
  onBioSubmit: PropTypes.func.isRequired,
  onLanguagesSubmit: PropTypes.func.isRequired,
  onAreaGroupSubmit: PropTypes.func.isRequired,
  onTagsSubmit: PropTypes.func.isRequired,
  onPhoneSubmit: PropTypes.func.isRequired,
  onBirthSubmit: PropTypes.func.isRequired,
  t: PropTypes.func.isRequired,
};

BusinessProfileEdit.defaultProps = {
  editing: undefined,
};

export default BusinessProfileEdit;
