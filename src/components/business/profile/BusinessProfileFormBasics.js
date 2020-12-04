import PropTypes from 'prop-types';
import { Formik } from 'formik';
import ListingFormSC from 'components/layout/listing/ListingFormSC';
import { TextField, DatePickerField } from 'components/general/fields';
import Dropzone from 'react-dropzone';
import UploadDropzoneSC from 'components/general/photo/UploadDropzone';
import { PhotoType } from 'utils/common-utils';
import UploadGallery from 'components/general/photo/UploadGallery';

function validate(values) {
  const errors = {};
  // if (!values.firstName) errors.firstName = 'First name is required!';
  // if (!values.lastName) errors.lastName = 'Last is required!';
  if (!values.bio) errors.bio = 'Bio is required!';
  if (!values.phone) errors.phone = 'Phone is required!';
  if (!values.birthday) errors.birthday = 'Birthday is required!';
  return errors;
}

const BusinessProfileFormBasics = ({ formRef, data, onSubmit, onDrop, t }) => (
  <Formik
    innerRef={formRef}
    initialValues={data}
    validate={validate}
    onSubmit={onSubmit}
    enableReinitialize
  >
    {
      ({ values, setFieldValue }) => (
        <ListingFormSC>
          <h1>Basics</h1>
          <TextField
            name="bio"
            label={t('business.listing.profile.bio')}
            placeholder={t('business.listing.profile.bio')}
            variant="outlined"
          />
          <TextField
            name="phone"
            label={t('business.listing.profile.phone')}
            placeholder={t('business.listing.profile.phone')}
            variant="outlined"
          />
          <DatePickerField
            name="birthday"
            label={t('business.listing.profile.birthday')}
            clearable
            autoOk
          />
          <Dropzone onDrop={onDrop(PhotoType.CV, values, setFieldValue)} accept="'.pdf, .doc'">
            {({ getRootProps, getInputProps, acceptedFiles }) => (
              <>
                {/* // TODO: Add a labe here */}
                <UploadDropzoneSC {...getRootProps()}>
                  <input {...getInputProps()} />
                  <p>{t('business.listing.profile.cv.dropzone')}</p>
                  <em>(Only *.pdf and *.doc files will be accepted)</em>
                </UploadDropzoneSC>
              </>
            )}
          </Dropzone>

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

BusinessProfileFormBasics.propTypes = {
  formRef: PropTypes.object.isRequired,
  data: PropTypes.object.isRequired,
  onSubmit: PropTypes.func.isRequired,
  onDrop: PropTypes.func.isRequired,
  t: PropTypes.func.isRequired,
};

export default BusinessProfileFormBasics;
