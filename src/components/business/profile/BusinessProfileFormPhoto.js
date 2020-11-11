import PropTypes from 'prop-types';
import useI18n from 'i18n/useI18n';
import { Formik, Form } from 'formik';
import Dropzone from 'react-dropzone';
import UploadDropzoneSC from 'components/general/photo/UploadDropzone';
import UploadGallery from 'components/general/photo/UploadGallery';
import BusinessAccountFormButtons from 'components/business/profile/BusinessProfileFormButtons';

const BusinessProfileFormPhoto = ({ data, onSkip, onSubmit, onDrop, onDelete, router }) => {
  const { t } = useI18n();
  return (
    <Formik
      initialValues={data}
      onSubmit={onSubmit}
      enableReinitialize
    >
      {
        ({ values, setFieldValue }) => (
          <Form>
            <h1>Profile Photos</h1>

            <Dropzone onDrop={onDrop(values, setFieldValue)}>
              {({ getRootProps, getInputProps }) => (
                <UploadDropzoneSC {...getRootProps()}>
                  <input {...getInputProps()} />
                  <p>{t('business.listing.profile.photo.dropzone')}</p>
                </UploadDropzoneSC>
              )}
            </Dropzone>

            <UploadGallery
              photos={values.photos}
              onDelete={id => onDelete(values, id, setFieldValue)}
            />

            <BusinessAccountFormButtons
              showNext
              onBack={() => router.push('/business/profile/basics')}
              onSkip={onSkip}
              t={t}
            />
          </Form>
        )
      }
    </Formik>
  );
};

BusinessProfileFormPhoto.propTypes = {
  data: PropTypes.object.isRequired,
  onSkip: PropTypes.func.isRequired,
  onSubmit: PropTypes.func.isRequired,
  onDrop: PropTypes.func.isRequired,
  onDelete: PropTypes.func.isRequired,
  router: PropTypes.object.isRequired,
};

export default BusinessProfileFormPhoto;
