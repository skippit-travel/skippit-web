import PropTypes from 'prop-types';
import { PhotoType } from 'utils/common-utils';
import { Formik } from 'formik';
import Dropzone from 'react-dropzone';
import ListingFormSC from 'components/layout/listing/ListingFormSC';
import UploadDropzoneSC from 'components/general/photo/UploadDropzone';
import UploadGallery from 'components/general/photo/UploadGallery';

const BusinessProfileFormPhoto = ({ formRef, data, onSubmit, onDrop, onDelete, t }) => (
  <Formik
    innerRef={formRef}
    initialValues={data}
    onSubmit={onSubmit}
    enableReinitialize
  >
    {
      ({ values, setFieldValue }) => (
        <ListingFormSC>
          <h1>Profile Photos</h1>

          <Dropzone onDrop={onDrop(PhotoType.PROFILE, values.profilePhotos, setFieldValue)}>
            {({ getRootProps, getInputProps }) => (
              <UploadDropzoneSC {...getRootProps()}>
                <input {...getInputProps()} />
                <p>{t('business.listing.profile.photo.dropzone')}</p>
              </UploadDropzoneSC>
            )}
          </Dropzone>

          <UploadGallery
            photos={values.profilePhotos}
            onDelete={id => onDelete(values, id, setFieldValue)}
          />
        </ListingFormSC>
      )
    }
  </Formik>
);

BusinessProfileFormPhoto.propTypes = {
  formRef: PropTypes.object.isRequired,
  data: PropTypes.object.isRequired,
  onSubmit: PropTypes.func.isRequired,
  onDrop: PropTypes.func.isRequired,
  onDelete: PropTypes.func.isRequired,
  t: PropTypes.func.isRequired,
};

export default BusinessProfileFormPhoto;
