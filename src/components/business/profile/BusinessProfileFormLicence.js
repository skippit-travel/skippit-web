import PropTypes from 'prop-types';
import { PhotoType } from 'utils/common-utils';
import { Formik, Form } from 'formik';
import { SelectField } from 'components/general/fields';
import Dropzone from 'react-dropzone';
import UploadDropzoneSC from 'components/general/photo/UploadDropzone';
import UploadGallery from 'components/general/photo/UploadGallery';
import BusinessAccountFormButtons from 'components/business/profile/BusinessProfileFormButtons';

function validate(values) {
  const errors = {};
  if (values.licences.length === 0) errors.licences = 'Select at least one licence!';
  return errors;
}

const BusinessProfileFormLicence = ({ data, licences, onDrop, onDelete, onBack, onSkip, onSubmit, t }) => (
  <Formik
    initialValues={data}
    validate={validate}
    onSubmit={onSubmit}
    enableReinitialize
  >
    {
      ({ values, setFieldValue }) => (
        <Form>
          <h1>Licence</h1>
          {
            licences && (
              <SelectField
                name="licences"
                label={t('business.listing.profile.licence')}
                options={licences}
                labelProp="descr"
                valueProp="id"
                multiple
              />
            )
          }

          <Dropzone onDrop={onDrop(PhotoType.LICENCE, values.licencePhotos, setFieldValue)}>
            {({ getRootProps, getInputProps }) => (
              <UploadDropzoneSC {...getRootProps()}>
                <input {...getInputProps()} />
                <p>{t('business.listing.profile.licence.dropzone')}</p>
              </UploadDropzoneSC>
            )}
          </Dropzone>

          <UploadGallery
            photos={values.licencePhotos}
            onDelete={id => onDelete(values, id, setFieldValue)}
          />

          <BusinessAccountFormButtons
            onBack={onBack}
            onSkip={onSkip}
            t={t}
          />
        </Form>
      )
    }
  </Formik>
);

BusinessProfileFormLicence.propTypes = {
  data: PropTypes.object.isRequired,
  licences: PropTypes.array.isRequired,
  onDrop: PropTypes.func.isRequired,
  onDelete: PropTypes.func.isRequired,
  onBack: PropTypes.func.isRequired,
  onSkip: PropTypes.func.isRequired,
  onSubmit: PropTypes.func.isRequired,
  t: PropTypes.func.isRequired,
};

export default BusinessProfileFormLicence;
