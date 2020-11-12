import PropTypes from 'prop-types';
import { PhotoType } from 'utils/common-utils';
import { Formik, Form } from 'formik';
import Dropzone from 'react-dropzone';
import UploadDropzoneSC from 'components/general/photo/UploadDropzone';
import UploadGallery from 'components/general/photo/UploadGallery';
import BusinessAccountFormButtons from 'components/business/profile/BusinessProfileFormButtons';

const BusinessProfileFormPhoto = ({ data, onBack, onSkip, onSubmit, onDrop, onDelete, t }) => (
  <Formik
    initialValues={data}
    onSubmit={onSubmit}
    enableReinitialize
  >
    {
      ({ values, setFieldValue }) => (
        <Form>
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

          <BusinessAccountFormButtons
            showNext
            onBack={onBack}
            onSkip={onSkip}
            t={t}
          />
        </Form>
      )
    }
  </Formik>
);

BusinessProfileFormPhoto.propTypes = {
  data: PropTypes.object.isRequired,
  onBack: PropTypes.func.isRequired,
  onSkip: PropTypes.func.isRequired,
  onSubmit: PropTypes.func.isRequired,
  onDrop: PropTypes.func.isRequired,
  onDelete: PropTypes.func.isRequired,
  t: PropTypes.func.isRequired,
};

export default BusinessProfileFormPhoto;
