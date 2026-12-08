import useI18n from 'i18n/useI18n';
import PropTypes from 'prop-types';
import { Field, getIn } from 'formik';
import TextField from '@mui/material/TextField';
import styles from 'components/general/fields/PasswordField.module.css';

const FormikPassword = ({ field, form: { touched, errors }, className = '', ...props }) => {
  const { t } = useI18n();
  const error = (getIn(touched, field.name) && getIn(errors, field.name));
  return (
    <TextField
      type="password"
      {...field}
      {...props}
      error={!!error}
      helperText={error ? t(error) : undefined}
      className={`${styles.container} ${className}`}
    />
  );
};

FormikPassword.propTypes = {
  field: PropTypes.object.isRequired,
  form: PropTypes.object.isRequired,
  className: PropTypes.string,
};

const PasswordField = props => (
  <Field component={FormikPassword} {...props} />
);

export default PasswordField;
