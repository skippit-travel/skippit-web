import PropTypes from 'prop-types';
import { useState } from 'react';
import { UploadType } from 'utils/vars/commons/file-vars';
import TextInput from 'components/general/inputs/TextInput';
import Typography from 'components/general/typography/Typography';
import EditSection from 'components/business/profile/edit/EditSection';
import UploadGallery from 'components/general/photo/UploadGallery';
import styled from 'styled-components';

const BioFieldSC = styled(TextInput)`
  width: 100%;
`;

const BusinessProfileEdit = ({
  profile,
  editing,
  setEditing,
  onDropImage,
  onDeleteImage,
  onBioSubmit,
  onLanguagesSubmit,
  onAreaGroupSubmit,
  onTagsSubmit,
  t,
}) => {
  const [galleryPhotos, setGalleryPhotos] = useState(profile.galleryPhotos);
  const [bio, setBio] = useState(profile.bio);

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
      <EditSection
        title={t('business.listing.profile.edit.photos')}
        editing={editing === 'photos'}
        onEdit={() => setEditing('photos')}
        onDone={() => setEditing(undefined)}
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
        onDone={onLanguagesSubmit}
      >
        {
          profile?.languages?.map(lang => lang.description).join(', ')
        }
      </EditSection>
      <EditSection
        title={t('business.listing.profile.edit.workingAreas')}
        editing={editing === 'workingAreas'}
        onEdit={() => setEditing('workingAreas')}
        onDone={onAreaGroupSubmit}
      >
        {
          profile?.areaGroups?.map(areaGroup => t(areaGroup.code)).join(', ')
        }
      </EditSection>
      <EditSection
        title={t('business.listing.profile.edit.tags')}
        editing={editing === 'tags'}
        onEdit={() => setEditing('tags')}
        onDone={onTagsSubmit}
      >
        {
          profile?.tags?.map(tag => tag.title).join(', ')
        }
      </EditSection>
      <EditSection
        title={t('business.listing.profile.edit.licenceTypes')}
        editing={editing === 'licenceTypes'}
        onEdit={() => setEditing('licenceTypes')}
        tip="If you want to edit the types of your licences, please contact us at support@skippit.com"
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
        tip="If you want to edit your qualifications, please contact us at support@skippit.com"
        disableEditing
      >
        <span>some qualifications here</span>
      </EditSection>
    </div>
  );
};

BusinessProfileEdit.propTypes = {
  profile: PropTypes.object.isRequired,
  editing: PropTypes.string,
  setEditing: PropTypes.func.isRequired,
  onDropImage: PropTypes.func.isRequired,
  onDeleteImage: PropTypes.func.isRequired,
  onBioSubmit: PropTypes.func.isRequired,
  onLanguagesSubmit: PropTypes.func.isRequired,
  onAreaGroupSubmit: PropTypes.func.isRequired,
  onTagsSubmit: PropTypes.func.isRequired,
  t: PropTypes.func.isRequired,
};

BusinessProfileEdit.defaultProps = {
  editing: undefined,
};

export default BusinessProfileEdit;
