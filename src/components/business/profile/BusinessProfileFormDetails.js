import PropTypes from 'prop-types';
import { BUSINESS_ACCOUNT_TYPES } from 'utils/common-utils';
import { Formik } from 'formik';
import { SelectField, CheckboxField } from 'components/general/fields';
import { ListingFormSC, ListingFormFieldSC } from 'components/layout/listing/ListingFormSC';
import Typography from 'components/general/typography/Typography';

function validate(values) {
  const errors = {};
  // if (values.types.length === 0) errors.types = 'Select at least one type!';
  // if (values.languages.length === 0) errors.languages = 'Select at least one language!';
  // if (values.areaGroups.length === 0) errors.areaGroups = 'Select at least one working area!';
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
          <Typography variant="h4" component="h1">Details</Typography>

          <ListingFormFieldSC
            name="types"
            label={t('business.listing.profile.type')}
            options={BUSINESS_ACCOUNT_TYPES}
            labelProp="descr"
            valueProp="code"
            multiple
            as={SelectField}
          />

          <ListingFormFieldSC
            name="languages"
            label={t('business.listing.profile.language')}
            options={languages}
            labelProp="descr"
            valueProp="id"
            multiple
            as={SelectField}
          />

          <ListingFormFieldSC
            name="areaGroups"
            label={t('business.listing.profile.working.area')}
            options={areaGroupsOptions}
            multiple
            as={SelectField}
          />

          <ListingFormFieldSC
            name="firstAid"
            label={t('business.listing.profile.firstAid')}
            as={CheckboxField}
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
