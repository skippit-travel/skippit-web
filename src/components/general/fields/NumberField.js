import PropTypes from 'prop-types';
import { Field, getIn } from 'formik';
import NumberInput from 'components/general/inputs/NumberInput';

const FormikNumber = ({ field, form: { touched, errors }, ...props }) => {
  const error = (getIn(touched, field.name) && getIn(errors, field.name));
  return (
    <NumberInput
      {...field}
      {...props}
      error={error}
    />
  );
};

FormikNumber.propTypes = {
  field: PropTypes.object.isRequired,
  form: PropTypes.object.isRequired,
};

const NumberField = props => (
  <Field component={FormikNumber} {...props} />
);

export default NumberField;
