import PropTypes from 'prop-types';
import { PhotoType } from 'utils/common-utils';
import { Field } from 'formik';
import { SelectField } from 'components/general/fields';
import Dropzone from 'react-dropzone';
import LayoutListingWizard from 'components/layout/listing/LayoutListingWizard';
import { NavItems, StepMappings } from 'components/business/profile/helpers';
import UploadDropzoneSC from 'components/general/photo/UploadDropzone';
import UploadGallery from 'components/general/photo/UploadGallery';

function validate(values) {
  const errors = {};
  if (values.licences.length === 0) errors.licences = 'Select at least one licence!';
  return errors;
}

const BusinessProfileFormLicence = ({ data, licences, onDrop, onDelete, onSubmit, goToStep, t }) => (
  <LayoutListingWizard
    title={t('business.listing.profile.title.licence')}
    navItems={NavItems}
    onSkip={goToStep(StepMappings.licence.next)}
    onBack={goToStep(StepMappings.licence.back)}
    data={data}
    validate={validate}
    onSubmit={onSubmit}
  >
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

  </LayoutListingWizard>
);

BusinessProfileFormLicence.propTypes = {
  data: PropTypes.object.isRequired,
  licences: PropTypes.array.isRequired,
  onDrop: PropTypes.func.isRequired,
  onDelete: PropTypes.func.isRequired,
  onSubmit: PropTypes.func.isRequired,
  goToStep: PropTypes.func.isRequired,
  t: PropTypes.func.isRequired,
};

export default BusinessProfileFormLicence;
