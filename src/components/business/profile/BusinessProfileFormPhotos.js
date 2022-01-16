import PropTypes from 'prop-types';
import { useState, useEffect } from 'react';
import { UploadType } from 'utils/vars/commons/file-vars';
import Alert from 'components/general/alert/Alert';
import UploadGallery from 'components/general/photo/UploadGallery';
import ListingSection from 'components/business/listing/ListingSection';
import ListingQuestion from 'components/business/listing/ListingQuestion';
import styled from 'styled-components';

const ErrorsSC = styled(ListingSection)`
  margin-top: auto;
`;
const AlertSC = styled(Alert)`
  && {
    padding-top: 0;
    padding-bottom: 0;
    margin-bottom: 2px;
  }
`;

const BusinessProfileFormLicence = ({ values, errors, onUpload, onDelete, setFieldValue, t }) => {
  const [images, setImages] = useState(values.galleryPhotos);
  useEffect(() => {
    if (values.galleryPhotos.length) {
      setImages(values.galleryPhotos);
    }
  }, [values.galleryPhotos.length]);

  useEffect(() => {
    setFieldValue('galleryPhotos', images);
  }, [images, setFieldValue]);

  function onDropImage(acceptedFiles, rejectedFiles, event) {
    return onUpload({
      uploadType: UploadType.ACCOUNT,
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
          title={t('business.listing.profile.photos.title')}
          description={t('business.listing.profile.photos.description')}
        />
        <UploadGallery
          values={values.galleryPhotos}
          onUpload={onDropImage}
          onDelete={onDeleteImage}
          t={t}
        />
      </ListingSection>
      {
        errors && (
          <ErrorsSC>
            {
              errors?.map(error => (
                <AlertSC
                  key={error.code}
                  severity="error"
                >
                  {t(error.code)}
                </AlertSC>
              ))
            }
          </ErrorsSC>
        )
      }
    </>
  );
};

BusinessProfileFormLicence.propTypes = {
  values: PropTypes.object.isRequired,
  errors: PropTypes.object,
  onUpload: PropTypes.func.isRequired,
  onDelete: PropTypes.func.isRequired,
  setFieldValue: PropTypes.func.isRequired,
  t: PropTypes.func.isRequired,
};

export default BusinessProfileFormLicence;
