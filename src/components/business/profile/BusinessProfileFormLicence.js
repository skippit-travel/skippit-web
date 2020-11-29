import PropTypes from 'prop-types';
import { PhotoType } from 'utils/common-utils';
import { Formik, Field } from 'formik';
import Dropzone from 'react-dropzone';
import { SelectField } from 'components/general/fields';
import ListingFormSC from 'components/layout/listing/ListingFormSC';
import UploadDropzoneSC from 'components/general/photo/UploadDropzone';
import UploadGallery from 'components/general/photo/UploadGallery';

function validate(values) {
  const errors = {};
  if (values.licences.length === 0) errors.licences = 'Select at least one licence!';
  return errors;
}

const BusinessProfileFormLicence = ({ formRef, data, licences, onDrop, onDelete, onSubmit, t }) => (
  <Formik
    innerRef={formRef}
    initialValues={data}
    validate={validate}
    onSubmit={onSubmit}
    enableReinitialize
  >
    {
      () => (
        <ListingFormSC>
          <h1>What kind of license do you have?</h1>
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

          <Field name="licencePhotos">
            {
              ({ field: { value }, form: { setFieldValue } }) => (
                <Dropzone onDrop={onDrop(PhotoType.LICENCE, value, setFieldValue)}>
                  {({ getRootProps, getInputProps }) => (
                    <UploadDropzoneSC {...getRootProps()}>
                      <input {...getInputProps()} />
                      <p>{t('business.listing.profile.licence.dropzone')}</p>
                    </UploadDropzoneSC>
                  )}
                </Dropzone>
              )
            }
          </Field>

          <Field name="licencePhotos">
            {
              ({ field: { value }, form: { values, setFieldValue } }) => (
                <UploadGallery
                  photos={value}
                  onDelete={id => onDelete(values, id, setFieldValue)}
                />
              )
            }
          </Field>
        </ListingFormSC>
      )
    }
  </Formik>
);

BusinessProfileFormLicence.propTypes = {
  formRef: PropTypes.object.isRequired,
  data: PropTypes.object.isRequired,
  licences: PropTypes.array.isRequired,
  onDrop: PropTypes.func.isRequired,
  onDelete: PropTypes.func.isRequired,
  onSubmit: PropTypes.func.isRequired,
  t: PropTypes.func.isRequired,
};

export default BusinessProfileFormLicence;
