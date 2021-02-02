import PropTypes from 'prop-types';
import { Formik, getIn, Field } from 'formik';
import Dropzone from 'react-dropzone';
import { PhotoType } from 'utils/common-utils';
import { getImageUrl, SIZE } from 'utils/file-utils';
import { TextField, DatePickerField } from 'components/general/fields';
import FormHelperText from '@material-ui/core/FormHelperText';
import FormControl from '@material-ui/core/FormControl';
import { ListingFormSC, ListingFormFieldSC } from 'components/layout/listing/ListingFormSC';
import UploadDropzoneSC from 'components/general/photo/UploadDropzone';
import ProfileListingPhoto from 'components/business/profile/ProfileListingPhoto';
import Typography from 'components/general/typography/Typography';

function validate(values) {
  const errors = {};
  // if (!values.bio) errors.bio = 'Bio is required!';
  // if (!values.phone) errors.phone = 'Phone is required!';
  // if (!values.birthday) errors.birthday = 'Birthday is required!';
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
      ({ values, setFieldValue, errors }) => (
        <ListingFormSC>
          <Typography variant="h4" component="h1">Basics</Typography>
          <ProfileListingPhoto
            value={getImageUrl(values.profilePhotos?.[0]?.filename, SIZE.SMALL)}
            onUpload={onDrop}
            onDelete={() => {}}
            t={t}
          />
          <ListingFormFieldSC
            name="bio"
            label={t('business.listing.profile.bio')}
            placeholder={t('business.listing.profile.bio')}
            variant="outlined"
            multiline
            maxLength={1500}
            as={TextField}
          />
          <ListingFormFieldSC
            name="phone"
            label={t('business.listing.profile.phone')}
            placeholder={t('business.listing.profile.phone')}
            variant="outlined"
            as={TextField}
          />
          <ListingFormFieldSC
            name="birthday"
            label={t('business.listing.profile.birthday')}
            clearable
            autoOk
            as={DatePickerField}
          />
          <Field name="cv">
            {
              ({ field: { value, name } }) => (
                <Dropzone onDrop={onDrop(PhotoType.CV, value, setFieldValue)} accept="'.pdf, .doc'">
                  {({ getRootProps, getInputProps }) => {
                    const error = (getIn(errors, name));
                    return (
                      <>
                        <FormControl error={!!error}>
                          <UploadDropzoneSC {...getRootProps()}>
                            <input {...getInputProps()} name="cv" />
                            <p>{t('business.listing.profile.cv.dropzone')}</p>
                            <em>(Only *.pdf and *.doc files will be accepted)</em>
                          </UploadDropzoneSC>
                          {error && <FormHelperText id="component-error-text">{error}</FormHelperText>}
                        </FormControl>
                      </>
                    );
                  }}
                </Dropzone>
              )
            }
          </Field>

          {/*<Dropzone onDrop={onDrop(PhotoType.PROFILE, values.profilePhotos, setFieldValue)}>*/}
          {/*  {({ getRootProps, getInputProps }) => (*/}
          {/*    <UploadDropzoneSC {...getRootProps()}>*/}
          {/*      <input {...getInputProps()} />*/}
          {/*      <p>{t('business.listing.profile.photo.dropzone')}</p>*/}
          {/*    </UploadDropzoneSC>*/}
          {/*  )}*/}
          {/*</Dropzone>*/}

          {/*<UploadGallery*/}
          {/*  photos={values.profilePhotos}*/}
          {/*  onDelete={id => onDelete(values, id, setFieldValue)}*/}
          {/*/>*/}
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
