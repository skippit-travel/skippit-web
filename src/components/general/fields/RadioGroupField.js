import PropTypes from 'prop-types';
import { Field, getIn } from 'formik';
import RadioGroupInput from 'components/general/inputs/RadioGroupInput';

const FormikRadioGroup = ({ field, form: { touched, errors }, ...props }) => {
  const error = (getIn(touched, field.name) && getIn(errors, field.name));
  return (
    <RadioGroupInput
      {...field}
      {...props}
      error={error}
    />
  );
};

FormikRadioGroup.propTypes = {
  field: PropTypes.object.isRequired,
  form: PropTypes.object.isRequired,
};

const RadioGroupField = props => (
  <Field component={FormikRadioGroup} {...props} />
);

export default RadioGroupField;
