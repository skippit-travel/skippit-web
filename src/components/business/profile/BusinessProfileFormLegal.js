import PropTypes from 'prop-types';
import { Formik } from 'formik';
import { TextField } from 'components/general/fields';
import { ListingFormSC, ListingFormFieldSC } from 'components/layout/listing/ListingFormSC';
import Typography from 'components/general/typography/Typography';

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
          <Typography variant="h4" component="h1">{t('business.listing.profile.legal.subtitle')}</Typography>
          <ListingFormFieldSC
            name="legal.companyName"
            label={t('business.listing.profile.legal.companyName')}
            placeholder={t('business.listing.profile.legal.companyName')}
            variant="outlined"
            as={TextField}
          />
          <ListingFormFieldSC
            name="legal.activity"
            label={t('business.listing.profile.legal.activity')}
            placeholder={t('business.listing.profile.legal.activity')}
            variant="outlined"
            as={TextField}
          />
          <ListingFormFieldSC
            name="legal.taxpayerId"
            label={t('business.listing.profile.legal.taxpayerId')}
            placeholder={t('business.listing.profile.legal.taxpayerId')}
            variant="outlined"
            as={TextField}
          />
          <ListingFormFieldSC
            name="legal.taxAuthority"
            label={t('business.listing.profile.legal.taxAuthority')}
            placeholder={t('business.listing.profile.legal.taxAuthority')}
            variant="outlined"
            as={TextField}
          />
          <ListingFormFieldSC
            name="legal.address"
            label={t('business.listing.profile.legal.address')}
            placeholder={t('business.listing.profile.legal.address')}
            variant="outlined"
            as={TextField}
          />
          <ListingFormFieldSC
            name="legal.iban"
            label={t('business.listing.profile.legal.iban')}
            placeholder={t('business.listing.profile.legal.iban')}
            variant="outlined"
            as={TextField}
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
