import PropTypes from 'prop-types';
import { BUSINESS_ACCOUNT_TYPES } from 'utils/common-utils';
import { Formik } from 'formik';
import { SelectField } from 'components/general/fields';
import ListingFormSC from 'components/layout/listing/ListingFormSC';

function validate(values) {
  const errors = {};
  if (values.types.length === 0) errors.types = 'Select at least one type!';
  if (values.languages.length === 0) errors.languages = 'Select at least one language!';
  if (values.areaGroups.length === 0) errors.areaGroups = 'Select at least one working area!';
  return errors;
}

const BusinessProfileFormDetails = ({ formRef, data, languages, areaGroupsOptions, onSubmit, t }) => (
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
        </ListingFormSC>
      )
    }
  </Formik>
);

BusinessProfileFormDetails.propTypes = {
  formRef: PropTypes.object.isRequired,
  data: PropTypes.object.isRequired,
  languages: PropTypes.array.isRequired,
  areaGroupsOptions: PropTypes.array.isRequired,
  onSubmit: PropTypes.func.isRequired,
  t: PropTypes.func.isRequired,
};

export default BusinessProfileFormDetails;
