import PropTypes from 'prop-types';
import { Formik } from 'formik';
import ListingFormSC from 'components/layout/listing/ListingFormSC';
import { TextField } from 'components/general/fields';

function validate(values) {
  const errors = {};
  // if (!values.companyName) errors.companyName = 'Company Name is required';
  // if (!values.activity) errors.activity = 'Activity is required';
  // if (!values.taxpayerId) errors.taxpayerId = 'Taxpayer ID is required';
  // if (!values.taxAuthority) errors.taxAuthority = 'Tax Authority is required';
  // if (!values.address) errors.address = 'Address is required';
  // if (!values.iban) errors.iban = 'IBAN is required';
  return errors;
}

const BusinessProfileFormLegal = ({ formRef, data, onSubmit, t }) => (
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
          <h2>{t('business.listing.profile.legal.subtitle')}</h2>
          <TextField
            name="legal.companyName"
            label={t('business.listing.profile.legal.companyName')}
            placeholder={t('business.listing.profile.legal.companyName')}
            variant="outlined"
          />
          <TextField
            name="legal.activity"
            label={t('business.listing.profile.legal.activity')}
            placeholder={t('business.listing.profile.legal.activity')}
            variant="outlined"
          />
          <TextField
            name="legal.taxpayerId"
            label={t('business.listing.profile.legal.taxpayerId')}
            placeholder={t('business.listing.profile.legal.taxpayerId')}
            variant="outlined"
          />
          <TextField
            name="legal.taxAuthority"
            label={t('business.listing.profile.legal.taxAuthority')}
            placeholder={t('business.listing.profile.legal.taxAuthority')}
            variant="outlined"
          />
          <TextField
            name="legal.address"
            label={t('business.listing.profile.legal.address')}
            placeholder={t('business.listing.profile.legal.address')}
            variant="outlined"
          />
          <TextField
            name="legal.iban"
            label={t('business.listing.profile.legal.iban')}
            placeholder={t('business.listing.profile.legal.iban')}
            variant="outlined"
          />
        </ListingFormSC>
      )
    }
  </Formik>
);

BusinessProfileFormLegal.propTypes = {
  formRef: PropTypes.object.isRequired,
  data: PropTypes.object.isRequired,
  onSubmit: PropTypes.func.isRequired,
  t: PropTypes.func.isRequired,
};

export default BusinessProfileFormLegal;
