import PropTypes from 'prop-types';
import { PhotoType } from 'utils/common-utils';
import { Formik, Field } from 'formik';
import Dropzone from 'react-dropzone';
import { SelectField } from 'components/general/fields';
import ListingFormSC from 'components/layout/listing/ListingFormSC';
import UploadDropzoneSC from 'components/general/photo/UploadDropzone';
import UploadGallery from 'components/general/photo/UploadGallery';
import styled from 'styled-components';

function validate(values) {
  const errors = {};
  if (values.licences.length === 0) errors.licences = 'Select at least one licence!';
  return errors;
}

const SelectFieldSC = styled.div`
  margin-bottom:1em;
  display: flex;
  flex-shrink: 0;
  width: 100%;
`;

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
              <SelectFieldSC>
                <SelectField
                  name="licences"
                  label={t('business.listing.profile.licence')}
                  options={licences}
                  labelProp="descr"
                  valueProp="id"
                  multiple
                />
              </SelectFieldSC>
            )
          }

          <Field name="licencePhotos">
            {
              ({ field: { value }, form: { setFieldValue } }) => (
                <Dropzone onDrop={onDrop(PhotoType.LICENCE, value, setFieldValue)} accept="'image/jpeg, image/png'">
                  {({ getRootProps, getInputProps, acceptedFiles }) => {
                    console.log(acceptedFiles);
                    return (
                      <UploadDropzoneSC {...getRootProps()}>
                        <input {...getInputProps()} />
                        <p>{t('business.listing.profile.licence.dropzone')}</p>
                        <em>(Only *.jpeg and *.png images will be accepted)</em>
                      </UploadDropzoneSC>
                    );
                  }}
                </Dropzone>
              )
            }
          </Field>

          <Field name="licencePhotos">
            {
              ({ field: { value }, form: { values, setFieldValue } }) => {
                console.log(value);
                return (
                  <UploadGallery
                    photos={value}
                    onDelete={id => onDelete(values, id, setFieldValue)}
                  />
                );
              }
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
