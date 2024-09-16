import PropTypes from 'prop-types';
import useI18n from 'i18n/useI18n';
import { Field, getIn } from 'formik';
import TextFieldMUI from '@mui/material/TextField';
import styles from 'components/general/fields/TextField.module.css';

const FormikText = ({ field, form: { touched, errors }, noborder = 'false', className, ...props }) => {
  const { t } = useI18n();
  const error = getIn(touched, field.name) && getIn(errors, field.name);
  return (
    <TextFieldMUI
      {...field}
      {...props}
      error={!!error}
      helperText={error ? t(error) : undefined}
      inputProps={{
        variant: 'outlined',
      }}
      noborder={noborder}
      className={`${styles.root} ${className}`}
    />
  );
};

FormikText.propTypes = {
  field: PropTypes.object.isRequired,
  form: PropTypes.object.isRequired,
  noborder: PropTypes.string,
  className: PropTypes.string,
};

const TextField = props => <Field component={FormikText} {...props} />;

export default TextField;
