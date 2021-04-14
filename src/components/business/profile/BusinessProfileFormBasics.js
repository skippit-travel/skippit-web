import PropTypes from 'prop-types';
import { Formik, getIn, Field } from 'formik';
import Dropzone from 'react-dropzone';
import { getDocUrl } from 'utils/file-utils';
import { UploadType } from 'utils/vars/commons/file-vars';
import FormControl from '@material-ui/core/FormControl';
import DeleteIcon from '@material-ui/icons/Delete';
import AttachFileIcon from '@material-ui/icons/AttachFile';
import FormHelperText from '@material-ui/core/FormHelperText';
import Typography from 'components/general/typography/Typography';
import UploadDropzoneSC from 'components/general/photo/UploadDropzone';
import { TextField, PhoneField, DatePickerField } from 'components/general/fields';
import { ListingFormSC, ListingFormFieldSC } from 'components/layout/listing/ListingFormSC';
import styled from 'styled-components';

const ResumeSC = styled.div`
  margin-top: ${({ theme }) => theme.space.small};
  display: flex;
  align-items: center;
  gap: ${({ theme }) => theme.space.small};
`;
const ResumeInnerSC = styled.div`
  padding:
          ${({ theme }) => theme.space.xsmall}
          ${({ theme }) => theme.space.small}
          ${({ theme }) => theme.space.xsmall}
          ${({ theme }) => theme.space.xsmall};
  display: inline-flex;
  align-items: center;
  align-self: flex-start;
  gap: ${({ theme }) => theme.space.xsmall};
  text-decoration: none;
  box-shadow: 0 1px 3px 0 rgba(0,0,0,0.2);
  border-radius: ${({ theme }) => theme.border.radius.small};
`;
const DeleteSC = styled.button`
  color: ${({ theme }) => theme.palette.error.main};
  cursor: pointer;
`;

function validate(values) {
  const errors = {};
  // if (!values.bio) errors.bio = 'Bio is required!';
  // if (!values.phone) errors.phone = 'Phone is required!';
  // if (!values.birthday) errors.birthday = 'Birthday is required!';
  return errors;
}

const BusinessProfileFormBasics = ({ formRef, data: initialValues, onUpload, onDeleteCV, onSubmit, t }) => {
  function onDropCV(setFieldValue) {
    return (acceptedFiles) => {
      onUpload({
        uploadType: UploadType.CV,
        files: acceptedFiles,
      })
        .forEach(p => p.then(res => setFieldValue('cv', res.data)));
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
                  <>
                    <Dropzone onDrop={onDropCV(setFieldValue)} accept=".pdf, .doc, .docx" multiple={false}>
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
                    {
                      field.value && (
                        <ResumeSC>
                          <ResumeInnerSC href={getDocUrl(field.value.filename)} target="_blank">
                            <AttachFileIcon />
                            CV
                          </ResumeInnerSC>
                          <DeleteSC
                            type="button"
                            onClick={() => onDeleteCV(field.value.id)
                              .then(() => setFieldValue('cv', undefined))}
                          >
                            <DeleteIcon />
                          </DeleteSC>
                        </ResumeSC>
                      )
                    }
                  </>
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
  onDeleteCV: PropTypes.func.isRequired,
  onSubmit: PropTypes.func.isRequired,
  t: PropTypes.func.isRequired,
};

export default BusinessProfileFormBasics;
