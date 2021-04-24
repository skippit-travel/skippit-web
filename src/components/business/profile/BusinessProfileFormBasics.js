import PropTypes from 'prop-types';
import { Formik } from 'formik';
import Typography from 'components/general/typography/Typography';
import { TextField, PhoneField, DatePickerField } from 'components/general/fields';
import { ListingFormSC, ListingFormFieldSC } from 'components/layout/listing/ListingFormSC';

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
          <Typography variant="h4" component="h1">Basics</Typography>
          <ListingFormFieldSC
            name="bio"
            label={t('business.listing.profile.bio')}
            placeholder={t('business.listing.profile.bio')}
            variant="outlined"
            multiline
            maxLength={1500}
            as={TextField}
          />
          <ListingFormFieldSC
            name="phone"
            label={t('business.listing.profile.phone')}
            placeholder={t('business.listing.profile.phone')}
            variant="outlined"
            value={values.phone.value}
            onChange={(value, data) => {
              setFieldValue('phone', {
                dialCode: data.dialCode,
                rawValue: value.slice(data.dialCode.length),
                value,
              });
            }}
            as={PhoneField}
          />
          <ListingFormFieldSC
            name="birthday"
            label={t('business.listing.profile.birthday')}
            clearable
            autoOk
            as={DatePickerField}
          />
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
