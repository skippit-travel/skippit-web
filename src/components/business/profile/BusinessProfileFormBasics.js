import PropTypes from 'prop-types';
import { Formik, getIn, Field } from 'formik';
import Dropzone from 'react-dropzone';
import { UploadType, OwnerType } from 'utils/vars/commons/file-vars';
import { getImageUrl, SIZE } from 'utils/file-utils';
import { TextField, PhoneField, DatePickerField } from 'components/general/fields';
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

const BusinessProfileFormBasics = ({ formRef, data: initialValues, onUpload, onDelete, onSubmit, t }) => {
  function onProfilePhoto(values, setFieldValue) {
    return (acceptedFiles) => {
      onUpload({ uploadType: UploadType.PROFILE, ownerType: OwnerType.CREW_PROFILE, files: acceptedFiles })
        .then(res => setFieldValue('profilePhotos', [...values, ...res.data]));
    };
  }

  function onDropCV(setFieldValue) {
    return (acceptedFiles) => {
      onUpload({ uploadType: UploadType.CV, ownerType: OwnerType.CREW_PROFILE, files: acceptedFiles })
        .then(res => setFieldValue('cv', res.data?.[0]));
    };
  }

  return (
    <Formik
      innerRef={formRef}
      initialValues={initialValues}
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
              onUpload={onProfilePhoto(values.profilePhotos, setFieldValue)}
              onDelete={() => onDelete(values.profilePhotos?.[0]?.id)}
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
              value={values.phone.value}
              onChange={(value, data) => {
                setFieldValue('phone', {
                  dialCode: data.dialCode,
                  rawValue: value.slice(data.dialCode.length),
                  value,
                });
              }}
              as={PhoneField}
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
                ({ field }) => (
                  <Dropzone onDrop={onDropCV(setFieldValue)} accept=".pdf, .doc, .docx">
                    {({ getRootProps, getInputProps }) => {
                      const error = (getIn(errors, field.name));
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
          </ListingFormSC>
        )
      }
    </Formik>
  );
};

BusinessProfileFormBasics.propTypes = {
  formRef: PropTypes.object.isRequired,
  data: PropTypes.object.isRequired,
  onUpload: PropTypes.func.isRequired,
  onDelete: PropTypes.func.isRequired,
  onSubmit: PropTypes.func.isRequired,
  t: PropTypes.func.isRequired,
};

export default BusinessProfileFormBasics;
