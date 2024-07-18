import PropTypes from 'prop-types';
import useI18n from 'i18n/useI18n';
import { getMaxAllowedBirth } from 'utils/date';
import { useFormikContext, getIn } from 'formik';
import { isPhoneValid } from 'utils/helpers/phone-helpers';
import ListingSection from 'components/business/listing/ListingSection';
import ListingQuestion from 'components/business/listing/ListingQuestion';
import { TextField, PhoneField, DatePickerField, SelectField } from 'components/general/fields';
import styles from 'components/business/profile/CrewListingPersonalDetails.module.css';

const CrewListingPersonalDetails = ({ languagesOptions }) => {
  const { t } = useI18n();
  const { values, touched, setFieldValue } = useFormikContext();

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
            minLength={2}
            maxLength={50}
            className={styles.textField}
          />
          <TextField
            name="lastName"
            placeholder={t('listing.crew.personal.last.name')}
            variant="outlined"
            minLength={2}
            maxLength={50}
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
        <DatePickerField name="birthday" clearable autoOk openTo="year" maxDate={getMaxAllowedBirth()} />
      </ListingSection>
      <ListingSection>
        <ListingQuestion title={t('listing.crew.personal.phone.title')} description={t('listing.crew.personal.phone.description')} />
        <PhoneField
          name="phone.value"
          variant="outlined"
          // value={values.phone.value}
          onChange={(value, country) => {
            setFieldValue('phone', {
              country,
              dialCode: country.dialCode,
              rawValue: value.slice(country.dialCode.length),
              value,
            });
          }}
          isValid={(inputNumber, country, countries) => !(getIn(touched, 'phone') && !isPhoneValid(inputNumber, country))}
        />
      </ListingSection>
      <ListingSection>
        <ListingQuestion title={t('listing.crew.personal.language.title')} description={t('listing.crew.personal.language.description')} />
        <SelectField name="languages" placeholder={t('listing.crew.personal.language.select')} options={languagesOptions} displayEmpty multiple />
      </ListingSection>
    </>
  );
};

CrewListingPersonalDetails.propTypes = {
  languagesOptions: PropTypes.array.isRequired,
};

export default CrewListingPersonalDetails;
