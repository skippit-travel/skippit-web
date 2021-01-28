import PropTypes from 'prop-types';
import { useState } from 'react';
import { PhotoType } from 'utils/common-utils';
import { Formik, Field, FieldArray, getIn } from 'formik';
import Dropzone from 'react-dropzone';
import CloseIcon from '@material-ui/icons/Close';
import Typography from 'components/general/typography/Typography';
import { ListingFormSC } from 'components/layout/listing/ListingFormSC';
import FormControl from '@material-ui/core/FormControl';
import FormHelperText from '@material-ui/core/FormHelperText';
import Button from 'components/general/button';
import UploadDropzoneSC from 'components/general/photo/UploadDropzone';
import UploadGallery from 'components/general/photo/UploadGallery';
import AddLicenceForm from 'components/business/profile/qualifications/AddLicenceForm';
import AddOtherForm from 'components/business/profile/qualifications/AddOtherForm';
import styled from 'styled-components';

const QualificationItemSC = styled.div`
  display: flex;
  justify-content: space-between;
  margin: ${props => props.theme.space.small} 0;
  padding: ${props => props.theme.space.xsmall};
  background: #fff;
  border-radius: max(0px,min(8px,((100vw - 4px) - 100%) * 9999)) / 8px;
  box-shadow: 0 1px 3px 0 rgba(0,0,0,0.2);
`;
const CloseIconSC = styled(CloseIcon)`
  font-size: 14px;
`;
const DeleteItemSC = styled.button`
  margin: 0;
  padding: 0;
  width: 20px;
  height: 20px;
  display: flex;
  justify-content: center;
  align-items: center;
  background: none;
  border: none;
  outline: 0;
  cursor: pointer;
  border-radius: 50%;
  box-shadow: 0 1px 2px rgba(0,0,0,0.1), 0 1px 3px rgba(0,0,0,0.2);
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

function getQualification({ id, other, licence }, licences) {
  return licence
    ? licences
      ?.filter(l => l.id === licence)
      ?.map(l => ({ id: l.id, description: l.descr }))
      ?.[0]
    : { id, description: other };
}

function validate(values) {
  const errors = {};
  // if (!values.licences.length) errors.licences = 'Select at least one licence!';
  // if (!values.licencePhotos.length) errors.licencePhotos = 'Please upload a photo of your license';
  return errors;
}

const BusinessProfileFormLicence = ({ formRef, data, licences, onDrop, onDelete, onSubmit, t }) => {
  const [editing, setEditing] = useState();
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
        ({ values }) => (
          <ListingFormSC>
            <Typography variant="h4" component="h1">What kind of license do you have?</Typography>

            <FieldArray
              name="qualifications"
              render={
                ({ remove, push }) => (
                  <>
                    <div>
                      {
                        values.qualifications
                          ?.map((qualification) => getQualification(qualification, licences))
                          ?.map(({ id, description }, index) => (
                            <QualificationItemSC key={id}>
                              {description}
                              <DeleteItemSC
                                type="button"
                                onClick={() => remove(index)}
                              >
                                <CloseIconSC />
                              </DeleteItemSC>
                            </QualificationItemSC>
                          ))
                      }
                      {/*{*/}
                      {/*  values.licences*/}
                      {/*    ?.map(licence => licences.filter(l => l.id === licence)[0])*/}
                      {/*    ?.map((licence, index) => (*/}
                      {/*      <QualificationItemSC key={licence.code}>*/}
                      {/*        {licence.descr}*/}
                      {/*        <DeleteItemSC*/}
                      {/*          type="button"*/}
                      {/*          onClick={() => remove(index)}*/}
                      {/*        >*/}
                      {/*          <CloseIconSC />*/}
                      {/*        </DeleteItemSC>*/}
                      {/*      </QualificationItemSC>*/}
                      {/*    ))*/}
                      {/*}*/}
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
}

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
