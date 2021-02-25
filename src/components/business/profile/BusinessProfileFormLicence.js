import PropTypes from 'prop-types';
import { useState } from 'react';
import cloneDeep from 'lodash/cloneDeep';
import PhotoType from 'utils/vars/commons/PhotoType';
import LicenceType from 'utils/vars/commons/LicenceType';
import { Formik, Field, FieldArray, getIn } from 'formik';
import Dropzone from 'react-dropzone';
import { CheckboxField } from 'components/general/fields';
import Typography from 'components/general/typography/Typography';
import { ListingFormSC } from 'components/layout/listing/ListingFormSC';
import FormControl from '@material-ui/core/FormControl';
import FormHelperText from '@material-ui/core/FormHelperText';
import Button from 'components/general/button';
import UploadDropzoneSC from 'components/general/photo/UploadDropzone';
import UploadGallery from 'components/general/photo/UploadGallery';
import QualificationItem from 'components/business/profile/qualifications/QualificationItem';
import AddLicenceForm from 'components/business/profile/qualifications/AddLicenceForm';
import AddOtherForm from 'components/business/profile/qualifications/AddOtherForm';
import styled from 'styled-components';

const FieldLabelSC = styled(Typography)`
  && {
    margin-top: ${props => props.theme.space.small};
  }
`;
const LicenceTypeSC = styled.div`
  display: flex;
  
`;
const AddButtonsSC = styled.div`
  display: flex;
  justify-content: flex-end;
`;
const AddButtonSc = styled(Button)`
  flex: 1;
  &:not(:last-child) {
    margin-right: ${props => props.theme.space.small};
  }
`;

function getQualification({ id, key, licenceType, licence, other }, licences) {
  return licence
    ? licences
      ?.filter(l => l.id === licence)
      ?.map(l => ({ key: id ?? key, type: licenceType, description: l.descr }))
      ?.[0]
    : { key: id ?? key, description: other };
}

function validate(values) {
  const errors = {};
  // if (!values.licences.length) errors.licences = 'Select at least one licence!';
  // if (!values.licencePhotos.length) errors.licencePhotos = 'Please upload a photo of your license';
  return errors;
}

const BusinessProfileFormLicence = ({ formRef, data, licences, onDrop, onDelete, onSubmit, t }) => {
  const [editing, setEditing] = useState();
  function onLicenceTypeChange(type, selected, values, setFieldValue) {
    let licenceTypes = cloneDeep(values.licenceTypes);
    if (selected.target.value === 'false') licenceTypes.push(type);
    if (selected.target.value === 'true') licenceTypes = licenceTypes.filter(lt => lt !== type);
    setFieldValue('licenceTypes', licenceTypes);
  }

  if (!licences || licences.length === 0) return null;
  return (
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
            <Typography variant="h4">{t('business.listing.profile.licence.title')}</Typography>

            <FieldLabelSC variant="h6">{t('business.listing.profile.licence.type')}</FieldLabelSC>
            <LicenceTypeSC>
              <CheckboxField
                name="licenceTypes"
                label={t(LicenceType.POWERBOAT)}
                value={values.licenceTypes?.filter(lt => lt === LicenceType.POWERBOAT).length > 0}
                onChange={selected => onLicenceTypeChange(LicenceType.POWERBOAT, selected, values, setFieldValue)}
              />
              <CheckboxField
                name="licenceTypes"
                label={t(LicenceType.SAILBOAT)}
                value={values.licenceTypes?.filter(lt => lt === LicenceType.SAILBOAT).length > 0}
                onChange={selected => onLicenceTypeChange(LicenceType.SAILBOAT, selected, values, setFieldValue)}
              />
            </LicenceTypeSC>

            <FieldLabelSC variant="h6">{t('business.listing.profile.licence.qualifications')}</FieldLabelSC>
            <FieldArray
              name="qualifications"
              render={
                ({ remove, push }) => (
                  <>
                    <div>
                      {
                        values.qualifications
                          ?.map((qualification) => getQualification(qualification, licences))
                          ?.map(({ key, type, description }, index) => (
                            <QualificationItem
                              key={key}
                              type={type}
                              description={description}
                              onRemove={() => remove(index)}
                              t={t}
                            />
                          ))
                      }
                    </div>

                    {
                      !editing && (
                        <AddButtonsSC>
                          <AddButtonSc
                            type="button"
                            variant="outlined"
                            onClick={() => setEditing('licence')}
                          >
                            Add Licence
                          </AddButtonSc>
                          <AddButtonSc
                            type="button"
                            variant="outlined"
                            onClick={() => setEditing('qualification')}
                          >
                            Add Other Qualification
                          </AddButtonSc>
                        </AddButtonsSC>
                      )
                    }

                    {
                      editing === 'licence' && (
                        <AddLicenceForm
                          options={licences}
                          onChange={push}
                          close={() => setEditing(undefined)}
                          t={t}
                        />
                      )
                    }

                    {
                      editing === 'qualification' && (
                        <AddOtherForm
                          onChange={push}
                          close={() => setEditing(undefined)}
                          t={t}
                        />
                      )
                    }

                  </>
                )
              }
            />

            <Field name="licencePhotos">
              {
                ({ field: { value, name }, form: { setFieldValue, errors } }) => (
                  <Dropzone onDrop={onDrop(PhotoType.LICENCE, value, setFieldValue)} accept="'image/jpeg, image/png'">
                    {({ getRootProps, getInputProps, acceptedFiles }) => {
                      const error = (getIn(errors, name));
                      return (
                        <>
                          {/* //TODO: Split in a different file */}
                          <FormControl error={!!error}>
                            <UploadDropzoneSC {...getRootProps()}>
                              <input {...getInputProps()} required name="licencePhotos" />
                              <p>{t('business.listing.profile.licence.dropzone')}</p>
                              <em>(Only *.jpeg and *.png images will be accepted)</em>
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

            <Field name="licencePhotos">
              {
                ({ field: { value }, form: { values: photosValues, setFieldValue } }) => (
                  <UploadGallery
                    photos={value}
                    onDelete={id => onDelete(photosValues, id, setFieldValue)}
                  />
                )
              }
            </Field>
          </ListingFormSC>
        )
      }
    </Formik>
  );
};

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
