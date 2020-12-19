import PropTypes from 'prop-types';
import { Formik } from 'formik';
import { ListingFormSC } from 'components/layout/listing/ListingFormSC';

function validate(values) {
  const errors = {};
  return errors;
}

const BusinessProfileFormExtras = ({ formRef, data, onSubmit, t }) => (
  <Formik
    innerRef={formRef}
    initialValues={data}
    validate={validate}
    onSubmit={onSubmit}
    enableReinitialize
  >
    {
      ({ values, setFieldValue, errors }) => (
        <ListingFormSC>
          <h1>Extras</h1>
        </ListingFormSC>
      )
    }
  </Formik>
);

BusinessProfileFormExtras.propTypes = {
  formRef: PropTypes.object.isRequired,
  data: PropTypes.object.isRequired,
  onSubmit: PropTypes.func.isRequired,
  t: PropTypes.func.isRequired,
};

export default BusinessProfileFormExtras;
