import PropTypes from 'prop-types';
import { BUSINESS_ACCOUNT_TYPES } from 'utils/common-utils';
import { Formik, Form } from 'formik';
import { SelectField } from 'components/general/fields';
import BusinessAccountFormButtons from 'components/business/profile/BusinessProfileFormButtons';

function validate(values) {
  const errors = {};
  if (values.types.length === 0) errors.types = 'Select at least one type!';
  if (values.languages.length === 0) errors.languages = 'Select at least one language!';
  if (values.areaGroups.length === 0) errors.areaGroups = 'Select at least one working area!';
  return errors;
}

const BusinessProfileFormDetails = ({ data, languages, areaGroupsOptions, onBack, onSkip, onSubmit, t }) => (
  <Formik
    initialValues={data}
    validate={validate}
    onSubmit={onSubmit}
    enableReinitialize
  >
    {
      () => (
        <Form>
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

          <BusinessAccountFormButtons
            onBack={onBack}
            onSkip={onSkip}
            t={t}
          />
        </Form>
      )
    }
  </Formik>
);

BusinessProfileFormDetails.propTypes = {
  data: PropTypes.object.isRequired,
  languages: PropTypes.array.isRequired,
  areaGroupsOptions: PropTypes.array.isRequired,
  onBack: PropTypes.func.isRequired,
  onSkip: PropTypes.func.isRequired,
  onSubmit: PropTypes.func.isRequired,
  t: PropTypes.func.isRequired,
};

export default BusinessProfileFormDetails;
