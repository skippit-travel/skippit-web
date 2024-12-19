import useI18n from 'i18n/useI18n';
import PropTypes from 'prop-types';
import { Field, getIn } from 'formik';
import { PasswordInput } from 'components/general/inputs';

const FormikPassword = ({ field, form: { touched, errors }, ...props }) => {
  const { t } = useI18n();
  const error = (getIn(touched, field.name) && getIn(errors, field.name));
  return (
    <PasswordInput
      {...field}
      {...props}
      error={error ? t(error) : undefined}
    />
  );
};

FormikPassword.propTypes = {
  field: PropTypes.object.isRequired,
  form: PropTypes.object.isRequired,
};

const PasswordField = props => (
  <Field component={FormikPassword} {...props} />
);

export default PasswordField;
