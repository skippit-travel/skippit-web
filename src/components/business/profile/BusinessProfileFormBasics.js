import PropTypes from 'prop-types';
import { Formik } from 'formik';
import ListingFormSC from 'components/layout/listing/ListingFormSC';
import { TextField, DatePickerField } from 'components/general/fields';

function validate(values) {
  const errors = {};
  // if (!values.firstName) errors.firstName = 'First name is required!';
  // if (!values.lastName) errors.lastName = 'Last is required!';
  if (!values.bio) errors.bio = 'Bio is required!';
  if (!values.phone) errors.phone = 'Phone is required!';
  if (!values.birthday) errors.birthday = 'Birthday is required!';
  return errors;
}

const BusinessProfileFormBasics = ({ formRef, data, onSubmit, t }) => (
  <Formik
    innerRef={formRef}
    initialValues={data}
    validate={validate}
    onSubmit={onSubmit}
    enableReinitialize
  >
    {
      () => (
        <ListingFormSC>
          <h1>Basics</h1>
          <TextField
            name="bio"
            label={t('business.listing.profile.bio')}
            placeholder={t('business.listing.profile.bio')}
            variant="outlined"
          />
          <TextField
            name="phone"
            label={t('business.listing.profile.phone')}
            placeholder={t('business.listing.profile.phone')}
            variant="outlined"
          />
          <DatePickerField
            name="birthday"
            label={t('business.listing.profile.birthday')}
            clearable
            autoOk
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
