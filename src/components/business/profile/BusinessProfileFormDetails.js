import PropTypes from 'prop-types';
import { BUSINESS_ACCOUNT_TYPES } from 'utils/common-utils';
import { SelectField } from 'components/general/fields';
import LayoutListingWizard from 'components/layout/listing/LayoutListingWizard';
import { NavItems, StepMappings } from 'components/business/profile/helpers';

function validate(values) {
  const errors = {};
  if (values.types.length === 0) errors.types = 'Select at least one type!';
  if (values.languages.length === 0) errors.languages = 'Select at least one language!';
  if (values.areaGroups.length === 0) errors.areaGroups = 'Select at least one working area!';
  return errors;
}

const BusinessProfileFormDetails = ({ data, languages, areaGroupsOptions, onSubmit, goToStep, t }) => (
  <LayoutListingWizard
    title={t('business.listing.profile.title.details')}
    navItems={NavItems}
    onSkip={goToStep(StepMappings.details.next)}
    onBack={goToStep(StepMappings.details.back)}
    data={data}
    validate={validate}
    onSubmit={onSubmit}
  >
    <h1>Details</h1>

    <SelectField
      name="types"
      label={t('business.account.type')}
      options={BUSINESS_ACCOUNT_TYPES}
      labelProp="descr"
      valueProp="code"
      multiple
    />

    <SelectField
      name="languages"
      label={t('business.account.language')}
      options={languages}
      labelProp="descr"
      valueProp="id"
      multiple
    />

    <SelectField
      name="areaGroups"
      label={t('business.account.working.area')}
      options={areaGroupsOptions}
      multiple
    />
  </LayoutListingWizard>
);

BusinessProfileFormDetails.propTypes = {
  data: PropTypes.object.isRequired,
  languages: PropTypes.array.isRequired,
  areaGroupsOptions: PropTypes.array.isRequired,
  onSubmit: PropTypes.func.isRequired,
  goToStep: PropTypes.func.isRequired,
  t: PropTypes.func.isRequired,
};

export default BusinessProfileFormDetails;
