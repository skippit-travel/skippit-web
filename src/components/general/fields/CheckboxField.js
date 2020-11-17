import PropTypes from 'prop-types';
import { Field, getIn } from 'formik';
import CheckboxInput from 'components/general/inputs/CheckboxInput';

const FormikCheckbox = ({ field, form: { touched, errors }, ...props }) => {
  const error = (getIn(touched, field.name) && getIn(errors, field.name));
  return (
    <CheckboxInput
      {...field}
      {...props}
      error={error}
    />
  );
};

FormikCheckbox.propTypes = {
  field: PropTypes.object.isRequired,
  form: PropTypes.object.isRequired,
};

const CheckboxField = props => (
  <Field component={FormikCheckbox} {...props} />
);

export default CheckboxField;
