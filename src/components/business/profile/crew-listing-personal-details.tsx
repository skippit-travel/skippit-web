import useI18n from 'i18n/use-i18n';
import { getMaxAllowedBirth } from 'utils/date';
import { useFormikContext } from 'formik';
import type { CrewFormValues } from 'utils/helpers/listing/crew-helpers';
import type { SelectOption } from 'components/general/inputs/select-input';
import ListingSection from 'components/business/listing/listing-section';
import TextField from 'components/general/fields/text-field';
import PhoneField from 'components/general/fields/phone-field';
import DatePickerField from 'components/general/fields/date-picker-field';
import SelectField from 'components/general/fields/select-field';

type Props = { languagesOptions: SelectOption[] };

const CrewListingPersonalDetails = ({ languagesOptions }: Props) => {
  const { t } = useI18n();
  const { values } = useFormikContext<CrewFormValues>();
  const displayName = [values.firstName, values.lastName && `${values.lastName.slice(0, 1)}.`].filter(Boolean).join(' ');

  return (
    <>
      <ListingSection title={t('listing.crew.personal.name.title')} description={t('listing.crew.personal.name.description')}>
        <div className="grid gap-4 sm:grid-cols-2">
          <TextField name="firstName" label={t('listing.crew.personal.first.name')} autoComplete="given-name" />
          <TextField name="lastName" label={t('listing.crew.personal.last.name')} autoComplete="family-name" />
        </div>
        {displayName && (
          <p className="m-0 rounded-control bg-tint px-4 py-3 text-[15px] text-muted">
            {t('listing.crew.personal.displayName')} <strong className="text-ink">{displayName}</strong>
          </p>
        )}
      </ListingSection>
      <ListingSection title={t('listing.crew.personal.dob.title')} description={t('listing.crew.personal.dob.description')}>
        <DatePickerField name="birthday" placeholder={t('listing.crew.personal.dob.select')} maxDate={getMaxAllowedBirth()} className="sm:max-w-xs" />
      </ListingSection>
      <ListingSection title={t('listing.crew.personal.phone.title')} description={t('listing.crew.personal.phone.description')}>
        <PhoneField name="phone" className="sm:max-w-sm" />
      </ListingSection>
      <ListingSection title={t('listing.crew.personal.language.title')} description={t('listing.crew.personal.language.description')}>
        <SelectField name="languages" placeholder={t('listing.crew.personal.language.select')} options={languagesOptions} multiple />
      </ListingSection>
    </>
  );
};

export default CrewListingPersonalDetails;
