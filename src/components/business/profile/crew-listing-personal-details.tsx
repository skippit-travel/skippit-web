import useI18n from 'i18n/use-i18n';
import { getMaxAllowedBirth } from 'utils/date';
import { useFormikContext } from 'formik';
import type { CrewFormValues } from 'utils/helpers/listing/crew-helpers';
import ListingSection from 'components/business/listing/listing-section';
import ListingQuestion from 'components/business/listing/listing-question';
import TextField from 'components/general/fields/text-field';
import PhoneField from 'components/general/fields/phone-field';
import DatePickerField from 'components/general/fields/date-picker-field';
import SelectField from 'components/general/fields/select-field';
import styles from 'components/business/profile/crew-listing-personal-details.module.scss';

type Props = { languagesOptions: { value: number | ''; label: string }[] };

const CrewListingPersonalDetails = ({ languagesOptions }: Props) => {
  const { t } = useI18n();
  const { values } = useFormikContext<CrewFormValues>();

  let displayName = '';
  if (values.firstName) displayName += `${values.firstName}`;
  if (values.lastName) displayName += ` ${values.lastName.slice(0, 1)}.`;

  return (
    <>
      <ListingSection>
        <ListingQuestion title={t('listing.crew.personal.name.title')} description={t('listing.crew.personal.name.description')} />
        <div className={styles.name}>
          <TextField
            name="firstName"
            placeholder={t('listing.crew.personal.first.name')}
            variant="outlined"
            className={styles.textField}
          />
          <TextField
            name="lastName"
            placeholder={t('listing.crew.personal.last.name')}
            variant="outlined"
            className={styles.textField}
          />
        </div>
        {displayName && (
          <span className={styles.displayNameLabel}>
            {t('listing.crew.personal.displayName')}
            &nbsp;
            <span className={styles.displayName}>{displayName}</span>
          </span>
        )}
      </ListingSection>
      <ListingSection>
        <ListingQuestion title={t('listing.crew.personal.dob.title')} description={t('listing.crew.personal.dob.description')} />
        <DatePickerField name="birthday" openTo="year" maxDate={getMaxAllowedBirth()} />
      </ListingSection>
      <ListingSection>
        <ListingQuestion title={t('listing.crew.personal.phone.title')} description={t('listing.crew.personal.phone.description')} />
        <PhoneField name="phone" />
      </ListingSection>
      <ListingSection>
        <ListingQuestion title={t('listing.crew.personal.language.title')} description={t('listing.crew.personal.language.description')} />
        <SelectField name="languages" placeholder={t('listing.crew.personal.language.select')} options={languagesOptions} displayEmpty multiple />
      </ListingSection>
    </>
  );
};


export default CrewListingPersonalDetails;
