import PropTypes from 'prop-types';
import { Formik } from 'formik';
import { TextField, PhoneField, DatePickerField } from 'components/general/fields';
import ListingFormSC from 'components/layout/listing/ListingFormSC';
import ListingSection from 'components/business/listing/ListingSection';
import ListingQuestion from 'components/business/listing/ListingQuestion';
import styled from 'styled-components';

const BioFieldSC = styled(TextField)`
  width: 100%;
`;

const BusinessProfileFormBasics = ({ formRef, data: initialValues, onSubmit, t }) => (
  <Formik
    innerRef={formRef}
    initialValues={initialValues}
    onSubmit={onSubmit}
    enableReinitialize
  >
    {
      ({ values, setFieldValue }) => (
        <ListingFormSC>
          <ListingSection>
            <ListingQuestion
              title={t('business.listing.profile.basics.bio.title')}
              description={t('business.listing.profile.basics.bio.description')}
            />
            <BioFieldSC
              name="bio"
              placeholder={t('business.listing.profile.basics.bio.placeholder')}
              variant="outlined"
              multiline
              maxLength={1500}
            />
          </ListingSection>
          <ListingSection>
            <ListingQuestion
              title={t('business.listing.profile.basics.phone.title')}
              description={t('business.listing.profile.basics.phone.description')}
            />
            <PhoneField
              name="phone"
              variant="outlined"
              value={values.phone.value}
              onChange={(value, data) => {
                setFieldValue('phone', {
                  dialCode: data.dialCode,
                  rawValue: value.slice(data.dialCode.length),
                  value,
                });
              }}
            />
          </ListingSection>
          <ListingSection>
            <ListingQuestion
              title={t('business.listing.profile.basics.birth.title')}
              description={t('business.listing.profile.basics.birth.description')}
            />
            <DatePickerField
              name="birthday"
              clearable
              autoOk
            />
          </ListingSection>
        </ListingFormSC>
      )
    }
  </Formik>
);

BusinessProfileFormBasics.propTypes = {
  formRef: PropTypes.object.isRequired,
  data: PropTypes.object.isRequired,
  onSubmit: PropTypes.func.isRequired,
  t: PropTypes.func.isRequired,
};

export default BusinessProfileFormBasics;
