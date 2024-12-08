import PropTypes from 'prop-types';
import useI18n from 'i18n/useI18n';
import { Field, getIn } from 'formik';
import PriceRange from 'components/general/inputs/PriceRange';

const FormikPriceRange = ({ field, form: { touched, errors, setFieldValue }, error, ...props }) => {
  const { t } = useI18n();
  const _error = error ?? (getIn(touched, field.name) && getIn(errors, field.name));
  return <PriceRange {...field} {...props} setFieldValue={setFieldValue} error={_error ? t(_error) : undefined} />;
};

FormikPriceRange.propTypes = {
  field: PropTypes.object.isRequired,
  form: PropTypes.object.isRequired,
  error: PropTypes.string,
};

const PriceRangeField = props => <Field component={FormikPriceRange} {...props} />;
export default PriceRangeField;
