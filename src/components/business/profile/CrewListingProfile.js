import PropTypes from 'prop-types';
import { useState, useEffect } from 'react';
import useI18n from 'i18n/useI18n';
import { SIZE, getImageUrl } from 'utils/file-utils';
import { UploadType } from 'utils/vars/commons/file-vars';
import UploadGallery from 'components/general/photo/UploadGallery';
import UploadPhoto from 'components/settings/personal/UploadPhoto';
import ListingSection from 'components/business/listing/ListingSection';
import ListingQuestion from 'components/business/listing/ListingQuestion';
import { TextField, SelectWithAllOptionField } from 'components/general/fields';
import styled from 'styled-components';

const BioFieldSC = styled(TextField)`
  width: 100%;
`;

const CrewListingProfile = ({ values, userPhoto, areaGroupsOptions, tagsOptions, onUploadUserPhoto, onDeleteUserPhoto, onUpload, onDelete, setFieldValue }) => {
  const { t } = useI18n();
  const [images, setImages] = useState(values.galleryPhotos);

  useEffect(() => {
    if (values.galleryPhotos.length) {
      setImages(values.galleryPhotos);
    }
  }, [values.galleryPhotos]);

  useEffect(() => {
    setFieldValue('galleryPhotos', images);
  }, [images, setFieldValue]);

  function onDropImage(acceptedFiles, rejectedFiles, event) {
    return onUpload({
      uploadType: UploadType.GALLERY,
      files: acceptedFiles,
    })
      .forEach(p => p.then(res => setImages(state => [...state, res.data])));
  }

  function onDeleteImage(id) {
    onDelete(id)
      .then(() => setImages(state => state.filter(image => image.id !== id)));
  }

  return (
    <>
      <ListingSection>
        <ListingQuestion
          title={t('listing.crew.profile.image.title')}
          description={t('listing.crew.profile.image.description')}
        />
        <UploadPhoto
          value={getImageUrl(userPhoto?.filename, SIZE.SMALL)}
          onUpload={onUploadUserPhoto}
          onDelete={onDeleteUserPhoto}
          t={t}
        />
      </ListingSection>
      <ListingSection>
        <ListingQuestion
          title={t('listing.crew.profile.bio.title')}
          description={t('listing.crew.profile.bio.description')}
        />
        <BioFieldSC
          name="bio"
          placeholder={t('business.listing.profile.basics.bio.placeholder')}
          variant="outlined"
          multiline
          minRows={3}
          maxLength={1500}
        />
      </ListingSection>
      <ListingSection>
        <ListingQuestion
          title={t('listing.crew.profile.gallery.title')}
          description={t('listing.crew.profile.gallery.description')}
        />
        <UploadGallery
          values={values.galleryPhotos}
          onUpload={onDropImage}
          onDelete={onDeleteImage}
          t={t}
        />
      </ListingSection>
      <ListingSection>
        <ListingQuestion
          title={t('listing.crew.profile.working-area.title')}
          description={t('listing.crew.profile.working-area.description')}
        />
        <SelectWithAllOptionField
          name="areaGroups"
          placeholder={t('listing.crew.profile.working-area.select')}
          options={areaGroupsOptions}
          onChange={setFieldValue}
        />
      </ListingSection>
      <ListingSection>
        <ListingQuestion
          title={t('listing.crew.profile.tags.title')}
          description={t('listing.crew.profile.tags.description')}
        />
        <SelectWithAllOptionField
          name="tags"
          placeholder={t('listing.crew.profile.tags.select')}
          options={tagsOptions}
          onChange={setFieldValue}
        />
      </ListingSection>
    </>
  )
};

CrewListingProfile.propTypes = {
  values: PropTypes.object.isRequired,
  userPhoto: PropTypes.object.isRequired,
  areaGroupsOptions: PropTypes.array.isRequired,
  tagsOptions: PropTypes.array.isRequired,
  onUploadUserPhoto: PropTypes.func.isRequired,
  onDeleteUserPhoto: PropTypes.func.isRequired,
  onUpload: PropTypes.func.isRequired,
  onDelete: PropTypes.func.isRequired,
  setFieldValue: PropTypes.func.isRequired,
};

export default CrewListingProfile;