import PropTypes from 'prop-types';
import useI18n from 'i18n/useI18n';
import { useFormikContext, getIn } from 'formik';
import { UploadType } from 'utils/vars/commons/file-vars';
import { getUserPlaceholderImage } from 'utils/media-utils';
import { useRef, useState, useEffect, useCallback } from 'react';
import UploadGallery from 'components/general/photo/UploadGallery';
import UploadPhoto from 'components/settings/personal/UploadPhoto';
import ListingSection from 'components/business/listing/ListingSection';
import ListingQuestion from 'components/business/listing/ListingQuestion';
import { TextField, SelectWithAllOptionField } from 'components/general/fields';
import styles from 'components/business/profile/CrewListingProfile.module.css';

const CrewListingProfile = ({
  skipperId,
  regionsOptions,
  areaGroupsOptions,
  tagsOptions,
  onUploadUserPhoto,
  onDeleteUserPhoto,
  onUpload,
  onDelete,
}) => {
  const { t } = useI18n();
  const initialized = useRef(false);
  const { values, errors, touched, setFieldValue } = useFormikContext();
  const [images, setImages] = useState([]);

  // Initialized the gallery photos
  useEffect(() => {
    if (!initialized.current && !images.length && values.galleryPhotos.length) {
      setImages(values.galleryPhotos);
      initialized.current = true;
    }
  }, [images, values.galleryPhotos]);

  useEffect(() => {
    setFieldValue('galleryPhotos', images);
  }, [images, setFieldValue]);

  const onDropImage = useCallback(
    (acceptedFiles, rejectedFiles, event) => {
      if (!skipperId) return;
      return onUpload({
        owner: skipperId,
        uploadType: UploadType.GALLERY,
        files: acceptedFiles,
      }).forEach(p => p.then(res => setImages(state => [...state, res.data])));
    },
    [skipperId, onUpload]
  );

  const onDeleteImage = useCallback(
    id => {
      onDelete(id).then(() => setImages(state => state.filter(image => image.id !== id)));
    },
    [onDelete]
  );
  return (
    <>
      <ListingSection>
        <ListingQuestion title={t('listing.crew.profile.image.title')} description={t('listing.crew.profile.image.description')} />
        <UploadPhoto
          value={values.userPhoto?.small}
          placeholder={getUserPlaceholderImage().small}
          onUpload={onUploadUserPhoto}
          onDelete={onDeleteUserPhoto}
        />
        {getIn(errors, 'userPhoto') && getIn(touched, 'userPhoto') && <span className={styles.error}>{t(errors.userPhoto)}</span>}
      </ListingSection>
      <ListingSection>
        <ListingQuestion title={t('listing.crew.profile.bio.title')} description={t('listing.crew.profile.bio.description')} />
        <TextField
          name="bio"
          placeholder={t('business.listing.profile.basics.bio.placeholder')}
          variant="outlined"
          multiline
          minRows={3}
          maxLength={1500}
          className={styles.bio}
        />
      </ListingSection>
      <ListingSection>
        <ListingQuestion title={t('listing.crew.profile.gallery.title')} description={t('listing.crew.profile.gallery.description')} />
        <UploadGallery values={values.galleryPhotos} onUpload={onDropImage} onDelete={onDeleteImage} />
        {getIn(errors, 'galleryPhotos') && getIn(touched, 'galleryPhotos') && (
          <span className={styles.error}>{t(errors.galleryPhotos)}</span>
        )}
      </ListingSection>
      <ListingSection>
        <ListingQuestion
          title={t('listing.crew.profile.working-area.title')}
          description={t('listing.crew.profile.working-area.description')}
        />
        <SelectWithAllOptionField
          name="regions"
          placeholder={t('listing.crew.profile.working-area.select')}
          options={regionsOptions}
          onChange={setFieldValue}
          displayEmpty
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
          displayEmpty
        />
      </ListingSection>
      {/*<ListingSection>*/}
      {/*  <ListingQuestion*/}
      {/*    title={t('listing.crew.profile.tags.title')}*/}
      {/*    description={t('listing.crew.profile.tags.description')}*/}
      {/*  />*/}
      {/*  <SelectWithAllOptionField*/}
      {/*    name="tags"*/}
      {/*    placeholder={t('listing.crew.profile.tags.select')}*/}
      {/*    options={tagsOptions}*/}
      {/*    onChange={setFieldValue}*/}
      {/*    displayEmpty*/}
      {/*  />*/}
      {/*</ListingSection>*/}
    </>
  );
};

CrewListingProfile.propTypes = {
  skipperId: PropTypes.number.isRequired,
  regionsOptions: PropTypes.array.isRequired,
  areaGroupsOptions: PropTypes.array.isRequired,
  tagsOptions: PropTypes.array.isRequired,
  onUploadUserPhoto: PropTypes.func.isRequired,
  onDeleteUserPhoto: PropTypes.func.isRequired,
  onUpload: PropTypes.func.isRequired,
  onDelete: PropTypes.func.isRequired,
};

export default CrewListingProfile;
