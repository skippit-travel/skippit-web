import { useState } from 'react';
import useI18n from 'i18n/useI18n';
import PropTypes from 'prop-types';
import cloneDeep from 'lodash/cloneDeep';
import Button from 'components/general/button';
import LicenceType from 'utils/vars/commons/LicenceType';
import { CheckboxField } from 'components/general/fields';
import { FieldArray, useFormikContext, getIn } from 'formik';
import ListingSection from 'components/business/listing/ListingSection';
import ListingQuestion from 'components/business/listing/ListingQuestion';
import QualificationItem from 'components/business/profile/qualifications/QualificationItem';
import AddQualificationModal from 'components/business/profile/qualifications/AddQualificationModal';
import styles from 'components/business/profile/CrewListingLicence.module.css';

function getQualification({ id, key, qualification, other, photo }, licences, generics) {
  return qualification
    ? [...licences, ...generics]?.filter(l => l.id === qualification)?.map(l => ({ key: id ?? key, title: l.title, photo: photo.thumbnail }))?.[0]
    : { key: id ?? key, title: other, photo: photo.thumbnail };
}

const CrewListingLicence = ({ licences, generics, onAddQualification }) => {
  const { t } = useI18n();
  const [editing, setEditing] = useState();
  const { values, errors, touched, setFieldValue } = useFormikContext();

  function onLicenceTypeChange(type, selected) {
    let licenceTypes = cloneDeep(values.licenceTypes);
    if (selected.target.value === 'false') licenceTypes.push(type);
    if (selected.target.value === 'true') licenceTypes = licenceTypes.filter(lt => lt !== type);
    setFieldValue('licenceTypes', licenceTypes);
  }

  if (!licences || licences.length === 0) return null;
  return (
    <>
      <ListingSection>
        <ListingQuestion title={t('listing.crew.licence.type.title')} description={t('listing.crew.licence.type.description')} />
        <div className={styles.licenceType}>
          <CheckboxField
            name="licenceTypes"
            label={t(LicenceType.POWERBOAT)}
            value={values.licenceTypes?.filter(lt => lt === LicenceType.POWERBOAT).length > 0}
            onChange={selected => onLicenceTypeChange(LicenceType.POWERBOAT, selected)}
            disableError
          />
          <CheckboxField
            name="licenceTypes"
            label={t(LicenceType.SAILBOAT)}
            value={values.licenceTypes?.filter(lt => lt === LicenceType.SAILBOAT).length > 0}
            onChange={selected => onLicenceTypeChange(LicenceType.SAILBOAT, selected)}
            disableError
          />
        </div>
        {getIn(errors, 'licenceTypes') && getIn(touched, 'licenceTypes') && <span className={styles.error}>{t(getIn(errors, 'licenceTypes'))}</span>}
      </ListingSection>

      <ListingSection>
        <ListingQuestion title={t('listing.crew.licence.qualifications.title')} description={t('listing.crew.licence.qualifications.description')} />
        <FieldArray
          name="qualifications"
          render={({ remove, push }) => (
            <>
              <div>
                {values.qualifications
                  ?.map(qualification => getQualification(qualification, licences, generics))
                  ?.map(({ key, title, photo }, index) => (
                    <QualificationItem key={key} title={title} photo={photo} onRemove={() => remove(index)} t={t} />
                  ))}
              </div>

              {!editing && (
                <div className={styles.actions}>
                  <Button type="button" variant="outlined" onClick={() => setEditing('licence')} className={styles.add}>
                    {t('listing.crew.licence.add-licence')}
                  </Button>
                  <Button type="button" variant="outlined" onClick={() => setEditing('qualification')} className={styles.add}>
                    {t('listing.crew.licence.add-qualification')}
                  </Button>
                </div>
              )}

              {getIn(errors, 'qualifications') && getIn(touched, 'qualifications') && (
                <span className={styles.error}>{t(getIn(errors, 'qualifications'))}</span>
              )}

              {editing === 'licence' && (
                <AddQualificationModal
                  isOpen={editing === 'licence'}
                  title={t('listing.crew.licence.licence.modal.title')}
                  translationCode="licence"
                  options={licences.filter(licence => !values.qualifications?.map(q => q.qualification)?.includes(licence.id))}
                  onAddQualification={onAddQualification}
                  close={() => setEditing(undefined)}
                />
              )}

              {editing === 'qualification' && (
                <AddQualificationModal
                  isOpen={editing === 'qualification'}
                  translationCode="qualification"
                  title={t('listing.crew.licence.qualification.modal.title')}
                  options={generics.filter(generic => !values.qualifications?.map(q => q.qualification)?.includes(generic.id))}
                  onAddQualification={onAddQualification}
                  close={() => setEditing(undefined)}
                  t={t}
                />
              )}
            </>
          )}
        />
      </ListingSection>
    </>
  );
};

CrewListingLicence.propTypes = {
  licences: PropTypes.array.isRequired,
  generics: PropTypes.array.isRequired,
  onAddQualification: PropTypes.func.isRequired,
};

export default CrewListingLicence;
