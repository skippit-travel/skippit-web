import PropTypes from 'prop-types';
import { Field, getIn } from 'formik';
import { SkippitPassword } from 'components/general/inputs';

const FormikPassword = ({ field, form: { touched, errors }, ...props }) => {
  const error = (getIn(touched, field.name) && getIn(errors, field.name));
  return (
    <SkippitPassword
      {...field}
      {...props}
      error={error}
    />
  );
};

FormikPassword.propTypes = {
  field: PropTypes.object.isRequired,
  form: PropTypes.object.isRequired,
};

export const PasswordField = props => (
  <Field component={FormikPassword} {...props} />
);

export default PasswordField;
