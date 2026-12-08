import { useState, type ChangeEvent } from 'react';
import type QualificationDef from 'utils/shapes/commons/QualificationDef';
import type { CrewFormValues } from 'utils/helpers/listing/crew-helpers';
import type { NewQualification } from 'components/business/profile/qualifications/AddQualificationModal';
import useI18n from 'i18n/useI18n';
import Button from '@mui/material/Button';
import LicenceType from 'utils/vars/commons/LicenceType';
import CheckboxInput from 'components/general/inputs/CheckboxInput';
import { FieldArray, useFormikContext, getIn } from 'formik';
import ListingSection from 'components/business/listing/ListingSection';
import ListingQuestion from 'components/business/listing/ListingQuestion';
import QualificationItem from 'components/business/profile/qualifications/QualificationItem';
import AddQualificationModal from 'components/business/profile/qualifications/AddQualificationModal';
import styles from 'components/business/profile/CrewListingLicence.module.scss';

type Qualification = NonNullable<CrewFormValues['qualifications']>[number];

function getQualification({ id, qualification, other, photo }: Qualification, licences: QualificationDef[], generics: QualificationDef[]) {
  const title = qualification ? [...licences, ...generics].find(l => l.id === qualification)?.title : other;
  return { key: id, title: title ?? '', photo: photo?.thumbnail ?? '' };
}

type Props = {
  licences: QualificationDef[];
  generics: QualificationDef[];
  onAddQualification: (values: NewQualification) => Promise<void>;
};

const CrewListingLicence = ({ licences, generics, onAddQualification }: Props) => {
  const { t } = useI18n();
  const [editing, setEditing] = useState<'licence' | 'qualification'>();
  const { values, errors, touched, setFieldValue } = useFormikContext<CrewFormValues>();

  function onLicenceTypeChange(type: LicenceType, selected: ChangeEvent<HTMLInputElement>) {
    let licenceTypes = [...(values.licenceTypes ?? [])];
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
          <CheckboxInput
            name="licenceTypes"
            label={t(LicenceType.POWERBOAT)}
            value={values.licenceTypes?.includes(LicenceType.POWERBOAT)}
            onChange={selected => onLicenceTypeChange(LicenceType.POWERBOAT, selected)}
            disableError
          />
          <CheckboxInput
            name="licenceTypes"
            label={t(LicenceType.SAILBOAT)}
            value={values.licenceTypes?.includes(LicenceType.SAILBOAT)}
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
                    <QualificationItem key={key} title={title} photo={photo} onRemove={() => remove(index)} />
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
                  options={generics.filter(generic => !values.qualifications?.map(q => q.qualification)?.includes(generic.id))}
                  onAddQualification={onAddQualification}
                  close={() => setEditing(undefined)}
                />
              )}
            </>
          )}
        />
      </ListingSection>
    </>
  );
};


export default CrewListingLicence;
