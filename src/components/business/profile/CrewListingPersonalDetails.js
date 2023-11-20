import PropTypes from 'prop-types';
import useI18n from 'i18n/useI18n';
import { getMaxAllowedBirth } from 'utils/date';
import ListingSection from 'components/business/listing/ListingSection';
import ListingQuestion from 'components/business/listing/ListingQuestion';
import {TextField, PhoneField, DatePickerField, SelectField} from 'components/general/fields';
import styled from 'styled-components';

const NameFieldSC = styled.div`
  display: flex;
  gap: ${props => props.theme.space.small};
`;

const CrewListingPersonalDetails = ({ values, touched, languagesOptions, setFieldValue }) => {
  const { t } = useI18n();
  return (
    <>
      <ListingSection>
        <ListingQuestion
          title={t('listing.crew.personal.name.title')}
          description={t('listing.crew.personal.name.description')}
        />
        <NameFieldSC>
          <TextField
            name="firstName"
            placeholder={t('listing.crew.personal.first.name')}
            variant="outlined"
            minLength={2}
            maxLength={50}
          />
          <TextField
            name="lastName"
            placeholder={t('listing.crew.personal.last.name')}
            variant="outlined"
            minLength={2}
            maxLength={50}
          />
        </NameFieldSC>
      </ListingSection>
      <ListingSection>
        <ListingQuestion
          title={t('listing.crew.personal.dob.title')}
          description={t('listing.crew.personal.dob.description')}
        />
        <DatePickerField
          name="birthday"
          clearable
          autoOk
          openTo="year"
          maxDate={getMaxAllowedBirth()}
        />
      </ListingSection>
      <ListingSection>
        <ListingQuestion
          title={t('listing.crew.personal.phone.title')}
          description={t('listing.crew.personal.phone.description')}
        />
        <PhoneField
          name="phone"
          variant="outlined"
          value={values.phone.value}
          onChange={(value, country) => {
            setFieldValue('phone', {
              dialCode: country.dialCode,
              rawValue: value.slice(country.dialCode.length),
              value,
            });
          }}
          isValid={(inputNumber, country, countries) => !(
            touched.phone &&
            country.format.replace('+', '').replaceAll(' ', '').length !== inputNumber.length
          )}
        />
      </ListingSection>
      <ListingSection>
        <ListingQuestion
          title={t('listing.crew.personal.language.title')}
          description={t('listing.crew.personal.language.description')}
        />
        <SelectField
          name="languages"
          placeholder={t('listing.crew.personal.language.select')}
          options={languagesOptions}
          multiple
        />
      </ListingSection>
    </>
  );
}

CrewListingPersonalDetails.propTypes = {
  values: PropTypes.object.isRequired,
  touched: PropTypes.object.isRequired,
  languagesOptions: PropTypes.array.isRequired,
  setFieldValue: PropTypes.func.isRequired,
};

export default CrewListingPersonalDetails;