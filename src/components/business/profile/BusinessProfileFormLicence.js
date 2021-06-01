import PropTypes from 'prop-types';
import { useState } from 'react';
import cloneDeep from 'lodash/cloneDeep';
import LicenceType from 'utils/vars/commons/LicenceType';
import { UploadType } from 'utils/vars/commons/file-vars';
import { Formik, Field, FieldArray } from 'formik';
import { CheckboxField } from 'components/general/fields';
import Typography from 'components/general/typography/Typography';
import { ListingFormSC } from 'components/layout/listing/ListingFormSC';
import Button from 'components/general/button';
import UploadGallery from 'components/general/photo/UploadGallery';
import QualificationItem from 'components/business/profile/qualifications/QualificationItem';
import AddLicenceForm from 'components/business/profile/qualifications/AddLicenceForm';
import AddOtherForm from 'components/business/profile/qualifications/AddOtherForm';
import ListingSection from 'components/business/listing/ListingSection';
import ListingQuestion from 'components/business/listing/ListingQuestion';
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
      ?.map(l => ({ key: id ?? key, type: licenceType, description: l.description }))
      ?.[0]
    : { key: id ?? key, description: other };
}

function validate(values) {
  const errors = {};
  // if (!values.licences.length) errors.licences = 'Select at least one licence!';
  // if (!values.licencePhotos.length) errors.licencePhotos = 'Please upload a photo of your license';
  return errors;
}

const BusinessProfileFormLicence = ({ formRef, data, licences, onUpload, onDelete, onSubmit, t }) => {
  const [editing, setEditing] = useState();
  function onLicenceTypeChange(type, selected, values, setFieldValue) {
    let licenceTypes = cloneDeep(values.licenceTypes);
    if (selected.target.value === 'false') licenceTypes.push(type);
    if (selected.target.value === 'true') licenceTypes = licenceTypes.filter(lt => lt !== type);
    setFieldValue('licenceTypes', licenceTypes);
  }

  function onDropLicence(values, setFieldValue) {
    return (acceptedFiles) => {
      onUpload({
        uploadType: UploadType.LICENCE,
        files: acceptedFiles,
      })
        .forEach(p => p.then(res => setFieldValue('licencePhotos', [...values, res.data])));
    };
  }

  function onDeleteLicence(values, setFieldValue) {
    return id => {
      onDelete(id)
        .then(() => {
          const photos = values.filter(photo => photo.id !== id);
          setFieldValue('licencePhotos', photos);
        });
    };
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

            <ListingSection>
              {/*<FieldLabelSC variant="h6">{t('business.listing.profile.licence.type')}</FieldLabelSC>*/}
              <ListingQuestion
                title={t('business.listing.profile.licence.type.title')}
                description={t('business.listing.profile.licence.type.description')}
              />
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
            </ListingSection>

            <ListingSection>
              {/*<FieldLabelSC variant="h6">{t('business.listing.profile.licence.qualifications')}</FieldLabelSC>*/}
              <ListingQuestion
                title={t('business.listing.profile.licence.qualifications.title')}
                description={t('business.listing.profile.licence.qualifications.description')}
              />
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
            </ListingSection>

            <ListingSection>
              {/*<FieldLabelSC variant="h6">{t('business.listing.profile.licence.photos')}</FieldLabelSC>*/}
              <ListingQuestion
                title={t('business.listing.profile.licence.photos.title')}
                description={t('business.listing.profile.licence.photos.description')}
              />
              <Field name="licencePhotos">
                {
                  () => (
                    <UploadGallery
                      values={values.licencePhotos}
                      onUpload={onDropLicence(values.licencePhotos, setFieldValue)}
                      onDelete={onDeleteLicence(values.licencePhotos, setFieldValue)}
                      t={t}
                    />
                  )
                }
              </Field>
            </ListingSection>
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
  onUpload: PropTypes.func.isRequired,
  onDelete: PropTypes.func.isRequired,
  onSubmit: PropTypes.func.isRequired,
  t: PropTypes.func.isRequired,
};

export default BusinessProfileFormLicence;
