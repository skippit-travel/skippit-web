import PropTypes from 'prop-types';
import { Formik, Field } from 'formik';
import { UploadType } from 'utils/vars/commons/file-vars';
import Typography from 'components/general/typography/Typography';
import UploadGallery from 'components/general/photo/UploadGallery';
import { ListingFormSC } from 'components/layout/listing/ListingFormSC';

const BusinessProfileFormLicence = ({ formRef, data, onUpload, onDelete, onSubmit, t }) => {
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
    <Formik
      innerRef={formRef}
      initialValues={data}
      onSubmit={onSubmit}
      enableReinitialize
    >
      {
        () => (
          <ListingFormSC>
            <Typography variant="h4">{t('business.listing.profile.photos.title')}</Typography>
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
          </ListingFormSC>
        )
      }
    </Formik>
  );
};

BusinessProfileFormLicence.propTypes = {
  formRef: PropTypes.object.isRequired,
  data: PropTypes.object.isRequired,
  onUpload: PropTypes.func.isRequired,
  onDelete: PropTypes.func.isRequired,
  onSubmit: PropTypes.func.isRequired,
  t: PropTypes.func.isRequired,
};

export default BusinessProfileFormLicence;
