import PropTypes from 'prop-types';
import { Field } from 'formik';
import { UploadType } from 'utils/vars/commons/file-vars';
import UploadGallery from 'components/general/photo/UploadGallery';
import ListingSection from 'components/business/listing/ListingSection';
import ListingQuestion from 'components/business/listing/ListingQuestion';

const BusinessProfileFormLicence = ({ onUpload, onDelete, t }) => {
  function onDropImage(values, setFieldValue) {
    return (acceptedFiles) => {
      onUpload({
        uploadType: UploadType.ACCOUNT,
        files: acceptedFiles,
      })
        .forEach(p => p.then(res => setFieldValue('galleryPhotos', [...values, res.data])));
    };
  }
  function onDeleteImage(values, setFieldValue) {
    return id => {
      onDelete(id)
        .then(() => {
          const photos = values.filter(photo => photo.id !== id);
          setFieldValue('galleryPhotos', photos);
        });
    };
  }
  return (
    <>
      <ListingSection>
        <ListingQuestion
          title={t('business.listing.profile.photos.title')}
          description={t('business.listing.profile.photos.description')}
        />
        <Field name="galleryPhotos">
          {
            ({ field, form }) => (
              <UploadGallery
                values={field.value}
                onUpload={onDropImage(field.value, form.setFieldValue)}
                onDelete={onDeleteImage(field.value, form.setFieldValue)}
                t={t}
              />
            )
          }
        </Field>
      </ListingSection>
    </>
  );
};

BusinessProfileFormLicence.propTypes = {
  onUpload: PropTypes.func.isRequired,
  onDelete: PropTypes.func.isRequired,
  t: PropTypes.func.isRequired,
};

export default BusinessProfileFormLicence;
