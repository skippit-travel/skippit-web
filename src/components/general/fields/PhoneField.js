import PropTypes from 'prop-types';
import { Field, getIn } from 'formik';
import { PhoneInput } from 'components/general/inputs';

const FormikPhone = ({ field, form: { touched, errors }, ...props }) => {
  const error = (getIn(touched, field.name) && getIn(errors, field.name));
  return (
    <PhoneInput
      {...field}
      {...props}
      error={error}
    />
  );
};

FormikPhone.propTypes = {
  field: PropTypes.object.isRequired,
  form: PropTypes.object.isRequired,
};

const PhoneField = props => (
  <Field component={FormikPhone} {...props} />
);

export default PhoneField;
