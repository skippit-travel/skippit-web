import { useState } from 'react';
import { Plus } from 'lucide-react';
import { FieldArray, useFormikContext, getIn } from 'formik';
import useI18n from 'i18n/use-i18n';
import LicenceType from 'utils/vars/commons/licence-type';
import type QualificationDef from 'utils/shapes/commons/qualification-def';
import type { CrewFormValues } from 'utils/helpers/listing/crew-helpers';
import type { NewQualification } from 'components/business/profile/qualifications/add-qualification-modal';
import ListingSection from 'components/business/listing/listing-section';
import QualificationItem from 'components/business/profile/qualifications/qualification-item';
import AddQualificationModal from 'components/business/profile/qualifications/add-qualification-modal';
import { secondaryButtonClass } from 'components/general/button/button-class';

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
  const errorOf = (name: string) => (getIn(errors, name) && getIn(touched, name) ? t(getIn(errors, name)) : undefined);
  const usedIds = values.qualifications?.map(q => q.qualification) ?? [];

  const toggleLicenceType = (type: LicenceType, checked: boolean) => {
    const current = values.licenceTypes ?? [];
    setFieldValue('licenceTypes', checked ? [...current, type] : current.filter(item => item !== type));
  };

  if (!licences || licences.length === 0) return null;
  return (
    <>
      <ListingSection title={t('listing.crew.licence.type.title')} description={t('listing.crew.licence.type.description')}>
        <div className="grid gap-3 sm:grid-cols-2">
          {[LicenceType.POWERBOAT, LicenceType.SAILBOAT].map(type => {
            const checked = values.licenceTypes?.includes(type) ?? false;
            return (
              <label
                key={type}
                className={`flex cursor-pointer items-center gap-3 rounded-panel border p-4 text-[15px] font-semibold text-ink ${checked ? 'border-primary bg-tint' : 'border-line hover:border-ink'}`}
              >
                <input
                  type="checkbox"
                  name="licenceTypes"
                  checked={checked}
                  onChange={event => toggleLicenceType(type, event.target.checked)}
                  className="m-0 size-[18px] cursor-pointer accent-primary"
                />
                {t(type)}
              </label>
            );
          })}
        </div>
        {errorOf('licenceTypes') && <p role="alert" className="m-0 text-sm text-danger">{errorOf('licenceTypes')}</p>}
      </ListingSection>
      <ListingSection title={t('listing.crew.licence.qualifications.title')} description={t('listing.crew.licence.qualifications.description')}>
        <FieldArray
          name="qualifications"
          render={({ remove }) => (
            <>
              {!!values.qualifications?.length && (
                <ul className="m-0 list-none divide-y divide-line rounded-panel border border-line p-0">
                  {values.qualifications
                    .map(qualification => getQualification(qualification, licences, generics))
                    .map(({ key, title, photo }, index) => (
                      <QualificationItem key={key} title={title} photo={photo} onRemove={() => remove(index)} />
                    ))}
                </ul>
              )}
              <div className="flex flex-wrap gap-3">
                <button type="button" onClick={() => setEditing('licence')} className={secondaryButtonClass}>
                  <Plus className="size-4" aria-hidden />
                  {t('listing.crew.licence.add-licence')}
                </button>
                <button type="button" onClick={() => setEditing('qualification')} className={secondaryButtonClass}>
                  <Plus className="size-4" aria-hidden />
                  {t('listing.crew.licence.add-qualification')}
                </button>
              </div>
              {errorOf('qualifications') && <p role="alert" className="m-0 text-sm text-danger">{errorOf('qualifications')}</p>}
            </>
          )}
        />
        <AddQualificationModal
          key={editing}
          isOpen={Boolean(editing)}
          translationCode={editing ?? 'licence'}
          options={(editing === 'qualification' ? generics : licences).filter(option => !usedIds.includes(option.id))}
          onAddQualification={onAddQualification}
          close={() => setEditing(undefined)}
        />
      </ListingSection>
    </>
  );
};

export default CrewListingLicence;
