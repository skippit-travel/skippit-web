import PropTypes from 'prop-types';
import { PhotoType } from 'utils/common-utils';
import { Field } from 'formik';
import Dropzone from 'react-dropzone';
import LayoutListingWizard from 'components/layout/listing/LayoutListingWizard';
import { NavItems, StepMappings } from 'components/business/profile/helpers';
import UploadDropzoneSC from 'components/general/photo/UploadDropzone';
import UploadGallery from 'components/general/photo/UploadGallery';

const BusinessProfileFormPhoto = ({ data, onSubmit, onDrop, onDelete, goToStep, t }) => (
  <LayoutListingWizard
    title={t('business.listing.profile.title.photo')}
    navItems={NavItems}
    onSkip={goToStep(StepMappings.photo.next)}
    onBack={goToStep(StepMappings.photo.back)}
    data={data}
    onSubmit={onSubmit}
  >
    <h1>Profile Photos</h1>

    <Field name="profilePhotos">
      {
        ({ field: { value }, form: { setFieldValue } }) => (
          <Dropzone onDrop={onDrop(PhotoType.PROFILE, value, setFieldValue)}>
            {({ getRootProps, getInputProps }) => (
              <UploadDropzoneSC {...getRootProps()}>
                <input {...getInputProps()} />
                <p>{t('business.listing.profile.photo.dropzone')}</p>
              </UploadDropzoneSC>
            )}
          </Dropzone>
        )
      }
    </Field>

    <Field name="profilePhotos">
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

BusinessProfileFormPhoto.propTypes = {
  data: PropTypes.object.isRequired,
  onSubmit: PropTypes.func.isRequired,
  onDrop: PropTypes.func.isRequired,
  onDelete: PropTypes.func.isRequired,
  goToStep: PropTypes.func.isRequired,
  t: PropTypes.func.isRequired,
};

export default BusinessProfileFormPhoto;
