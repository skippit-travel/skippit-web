import PropTypes from 'prop-types';
import useI18n from 'i18n/useI18n';
import { Field, getIn } from 'formik';
import SelectInput from 'components/general/inputs/SelectInput';

const FormikSelect = ({ field, form: { touched, errors }, error, ...props }) => {
  const { t } = useI18n();
  const _error = error ?? (getIn(touched, field.name) && getIn(errors, field.name));
  return <SelectInput {...field} {...props} error={_error ? t(_error) : undefined} />;
};

FormikSelect.propTypes = {
  field: PropTypes.object.isRequired,
  form: PropTypes.object.isRequired,
  error: PropTypes.string,
};

const SelectField = props => <Field component={FormikSelect} {...props} />;

export default SelectField;
