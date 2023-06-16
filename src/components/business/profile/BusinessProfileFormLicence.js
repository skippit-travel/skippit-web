import PropTypes from 'prop-types';
import { useState } from 'react';
import cloneDeep from 'lodash/cloneDeep';
import LicenceType from 'utils/vars/commons/LicenceType';
import { UploadType } from 'utils/vars/commons/file-vars';
import { QualificationType } from 'utils/vars/commons/QualificationType';
import { Field, FieldArray } from 'formik';
import Button from 'components/general/button';
import { CheckboxField } from 'components/general/fields';
import UploadGallery from 'components/general/photo/UploadGallery';
import QualificationItem from 'components/business/profile/qualifications/QualificationItem';
import AddQualificationForm from 'components/business/profile/qualifications/AddQualificationForm';
import ListingSection from 'components/business/listing/ListingSection';
import ListingQuestion from 'components/business/listing/ListingQuestion';
import styled from 'styled-components';

const LicenceTypeSC = styled.div`
  display: flex;
`;
const AddButtonsSC = styled.div`
  display: flex;
  justify-content: flex-end;
`;
const AddButtonSC = styled(Button)`
  flex: 1;
  &:not(:last-child) {
    margin-right: ${props => props.theme.space.small};
  }
`;

function getQualification({ id, key, qualification, other }, licences, generics) {
  return qualification
    ? [...licences, ...generics]
      ?.filter(l => l.id === qualification)
      ?.map(l => ({ key: id ?? key, title: l.title }))
      ?.[0]
    : { key: id ?? key, title: other };
}

const BusinessProfileFormLicence = ({ values, licences, generics, onUpload, onDelete, setFieldValue, t }) => {
  const [editing, setEditing] = useState();
  function onLicenceTypeChange(type, selected) {
    let licenceTypes = cloneDeep(values.licenceTypes);
    if (selected.target.value === 'false') licenceTypes.push(type);
    if (selected.target.value === 'true') licenceTypes = licenceTypes.filter(lt => lt !== type);
    setFieldValue('licenceTypes', licenceTypes);
  }

  function onDropLicence(acceptedFiles) {
    return onUpload({
      uploadType: UploadType.LICENCE,
      files: acceptedFiles,
    })
      .forEach(p => p.then(res => setFieldValue('licencePhotos', [...values.licencePhotos, res.data])));
  }

  function onDeleteLicence(id) {
    return onDelete(id)
      .then(() => {
        const photos = values.licencePhotos.filter(photo => photo.id !== id);
        setFieldValue('licencePhotos', photos);
      });
  }

  if (!licences || licences.length === 0) return null;
  return (
    <>
      <ListingSection>
        <ListingQuestion
          title={t('business.listing.profile.licence.type.title')}
          description={t('business.listing.profile.licence.type.description')}
        />
        <LicenceTypeSC>
          <CheckboxField
            name="licenceTypes"
            label={t(LicenceType.POWERBOAT)}
            value={values.licenceTypes?.filter(lt => lt === LicenceType.POWERBOAT).length > 0}
            onChange={selected => onLicenceTypeChange(LicenceType.POWERBOAT, selected)}
          />
          <CheckboxField
            name="licenceTypes"
            label={t(LicenceType.SAILBOAT)}
            value={values.licenceTypes?.filter(lt => lt === LicenceType.SAILBOAT).length > 0}
            onChange={selected => onLicenceTypeChange(LicenceType.SAILBOAT, selected)}
          />
        </LicenceTypeSC>
      </ListingSection>

      <ListingSection>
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
                      ?.map((qualification) => getQualification(qualification, licences, generics))
                      ?.map(({ key, title }, index) => (
                        <QualificationItem
                          key={key}
                          title={title}
                          onRemove={() => remove(index)}
                          t={t}
                        />
                      ))
                  }
                </div>

                {
                  !editing && (
                    <AddButtonsSC>
                      <AddButtonSC
                        type="button"
                        variant="outlined"
                        onClick={() => setEditing('licence')}
                      >
                        {t('business.listing.profile.licence.add-licence')}
                      </AddButtonSC>
                      <AddButtonSC
                        type="button"
                        variant="outlined"
                        onClick={() => setEditing('qualification')}
                      >
                        {t('business.listing.profile.licence.add-qualification')}
                      </AddButtonSC>
                    </AddButtonsSC>
                  )
                }

                {
                  editing === 'licence' && (
                    <AddQualificationForm
                      type={QualificationType.LICENCE}
                      // options={licences}
                      options={licences.filter(licence => !values.qualifications?.map(q => q.qualification)?.includes(licence.id))}
                      onChange={push}
                      close={() => setEditing(undefined)}
                      t={t}
                    />
                  )
                }

                {
                  editing === 'qualification' && (
                    <AddQualificationForm
                      type={QualificationType.LICENCE}
                      // options={generics}
                      options={generics.filter(generic => !values.qualifications?.map(q => q.qualification)?.includes(generic.id))}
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
        <ListingQuestion
          title={t('business.listing.profile.licence.photos.title')}
          description={t('business.listing.profile.licence.photos.description')}
        />
        <Field name="licencePhotos">
          {
            () => (
              <UploadGallery
                values={values.licencePhotos}
                onUpload={onDropLicence}
                onDelete={onDeleteLicence}
                t={t}
              />
            )
          }
        </Field>
      </ListingSection>
    </>
  );
};

BusinessProfileFormLicence.propTypes = {
  values: PropTypes.object.isRequired,
  licences: PropTypes.array.isRequired,
  generics: PropTypes.array.isRequired,
  onUpload: PropTypes.func.isRequired,
  onDelete: PropTypes.func.isRequired,
  setFieldValue: PropTypes.func.isRequired,
  t: PropTypes.func.isRequired,
};

export default BusinessProfileFormLicence;
