import PropTypes from 'prop-types';
import { TextField, DatePickerField } from 'components/general/fields';
import { NavItems, StepMappings } from 'components/business/profile/helpers';
import LayoutListingWizard from 'components/layout/listing/LayoutListingWizard';

function validate(values) {
  const errors = {};
  // if (!values.firstName) errors.firstName = 'First name is required!';
  // if (!values.lastName) errors.lastName = 'Last is required!';
  if (!values.bio) errors.bio = 'Bio is required!';
  if (!values.phone) errors.phone = 'Phone is required!';
  if (!values.birthday) errors.birthday = 'Birthday is required!';
  return errors;
}

const BusinessProfileFormBasics = ({ data, onSubmit, goToStep, t }) => (
  <LayoutListingWizard
    title={t('business.listing.profile.title.basics')}
    headerTitle="Basics"
    navItems={NavItems}
    onSkip={goToStep(StepMappings.basics.next)}
    onBack={goToStep(StepMappings.basics.back)}
    data={data}
    validate={validate}
    onSubmit={onSubmit}
  >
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
  </LayoutListingWizard>
);

BusinessProfileFormBasics.propTypes = {
  data: PropTypes.object.isRequired,
  onSubmit: PropTypes.func.isRequired,
  goToStep: PropTypes.func.isRequired,
  t: PropTypes.func.isRequired,
};

export default BusinessProfileFormBasics;
