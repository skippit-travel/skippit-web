import PropTypes from 'prop-types';
import useI18n from 'i18n/useI18n';
import { useFormikContext, getIn } from 'formik';
import { isPhoneValid } from 'utils/helpers/phone-helpers';
import { getLogoPlaceholderImage } from 'utils/media-utils';
import UploadPhoto from 'components/settings/personal/UploadPhoto';
import ListingSection from 'components/business/listing/ListingSection';
import ListingQuestion from 'components/business/listing/ListingQuestion';
import { TextField, PhoneField, SelectField } from 'components/general/fields';
import styled from 'styled-components';

const FlexWrapperSC = styled.div`
  display: flex;
  gap: ${props => props.theme.space.small};
  flex-wrap: wrap;
`;

const CompanyFormFields = ({ countries, onUploadLogo, onDeleteLogo }) => {
  const { t } = useI18n();
  const { values, touched, setFieldValue } = useFormikContext();
  return (
    <>
      <ListingSection>
        <ListingQuestion
          title={t('listing.crew.company.name.title')}
          description={t('listing.crew.company.name.description')}
        />
        <FlexWrapperSC>
          <TextField
            name="company.registeredName"
            label={t('listing.crew.company.registeredName')}
            variant="outlined"
            minLength={2}
            maxLength={50}
            required
          />
          <TextField
            name="company.brandName"
            label={t('listing.crew.company.brandName')}
            variant="outlined"
            minLength={2}
            maxLength={50}
            required
          />
        </FlexWrapperSC>
      </ListingSection>
      <ListingSection>
        <ListingQuestion
          title={t('listing.crew.company.location.title')}
        />
        <FlexWrapperSC>
          <SelectField
            name="company.country.id"
            label={t('listing.crew.company.country')}
            variant="outlined"
            minLength={2}
            maxLength={50}
            options={countries}
            required
            style={{ width: '230px' }}
          />
          <TextField
            name="company.state"
            label={t('listing.crew.company.state')}
            variant="outlined"
            minLength={2}
            maxLength={50}
          />
          <TextField
            name="company.city"
            label={t('listing.crew.company.city')}
            variant="outlined"
            minLength={2}
            maxLength={50}
            required
          />
          <TextField
            name="company.zip"
            label={t('listing.crew.company.zip')}
            variant="outlined"
            minLength={2}
            maxLength={50}
            required
          />
          <TextField
            name="company.address"
            label={t('listing.crew.company.address')}
            variant="outlined"
            minLength={2}
            maxLength={50}
            required
          />
          <TextField
            name="company.address2"
            label={t('listing.crew.company.address2')}
            variant="outlined"
            minLength={2}
            maxLength={50}
          />
        </FlexWrapperSC>
      </ListingSection>
      <ListingSection>
        <ListingQuestion
          title={t('listing.crew.company.contact.title')}
        />
        <FlexWrapperSC>
          <PhoneField
            name="company.phone.value"
            label={t('listing.crew.company.phone')}
            variant="outlined"
            // value={values.phone.value}
            onChange={(value, country) => {
              setFieldValue('company.phone', {
                dialCode: country.dialCode,
                rawValue: value.slice(country.dialCode.length),
                value,
                country,
              });
            }}
            isValid={(inputNumber, country, countries) => !(getIn(touched, 'company.phone') && !isPhoneValid(inputNumber, country))}
          />
          <TextField
            name="company.email"
            label={t('listing.crew.company.email')}
            variant="outlined"
            minLength={2}
            maxLength={50}
            required
          />
          <TextField
            name="company.website"
            label={t('listing.crew.company.website')}
            variant="outlined"
            minLength={2}
            maxLength={50}
          />
        </FlexWrapperSC>
      </ListingSection>
      <ListingSection>
        <ListingQuestion
          title={t('listing.crew.company.vat.title')}
        />
        <FlexWrapperSC>
          <TextField
            name="company.vatCode"
            label={t('listing.crew.company.vatCode')}
            variant="outlined"
            minLength={2}
            maxLength={50}
            required
          />
          <TextField
            name="company.vatNumber"
            label={t('listing.crew.company.vatNumber')}
            variant="outlined"
            minLength={2}
            maxLength={50}
            required
          />
        </FlexWrapperSC>
      </ListingSection>
      <ListingSection>
        <ListingQuestion
          title={t('listing.crew.company.directorName.title')}
        />
        <TextField
          name="company.directorName"
          label={t('listing.crew.company.directorName.title')}
          variant="outlined"
          minLength={2}
          maxLength={50}
          required
        />
      </ListingSection>
      <ListingSection>
        <ListingQuestion
          title={t('listing.crew.company.logo.title')}
        />
        <UploadPhoto
          value={values.company?.logo?.small}
          placeholder={getLogoPlaceholderImage().small}
          onUpload={onUploadLogo}
          onDelete={onDeleteLogo}
        />
      </ListingSection>
    </>
  );
};

CompanyFormFields.propTypes = {
  countries: PropTypes.array.isRequired,
  onUploadLogo: PropTypes.func.isRequired,
  onDeleteLogo: PropTypes.func.isRequired,
};

export default CompanyFormFields;