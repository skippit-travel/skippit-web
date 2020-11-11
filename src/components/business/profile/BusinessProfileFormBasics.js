import PropTypes from 'prop-types';
import useI18n from 'i18n/useI18n';
import { Formik, Form } from 'formik';
import { TextField, DatePickerField } from 'components/general/fields';
import BusinessAccountFormButtons from 'components/business/profile/BusinessProfileFormButtons';

function validate(values) {
  const errors = {};
  if (!values.firstName) errors.firstName = 'First name is required!';
  if (!values.lastName) errors.lastName = 'Last is required!';
  if (!values.bio) errors.bio = 'Bio is required!';
  if (!values.phone) errors.phone = 'Phone is required!';
  if (!values.birthday) errors.birthday = 'Birthday is required!';
  return errors;
}

const BusinessProfileFormBasics = ({ data, onSubmit, onSkip }) => {
  const { t } = useI18n();
  return (
    <Formik
      initialValues={data}
      validate={validate}
      onSubmit={onSubmit}
      enableReinitialize
    >
      {
        () => (
          <Form>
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
            <BusinessAccountFormButtons onSkip={onSkip} t={t} />
          </Form>
        )
      }
    </Formik>
  );
};

BusinessProfileFormBasics.propTypes = {
  data: PropTypes.object.isRequired,
  onSubmit: PropTypes.func.isRequired,
  onSkip: PropTypes.func.isRequired,
};

export default BusinessProfileFormBasics;
