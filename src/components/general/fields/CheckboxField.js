import PropTypes from 'prop-types';
import useI18n from 'i18n/useI18n';
import { Field, getIn } from 'formik';
import CheckboxInput from 'components/general/inputs/CheckboxInput';

const FormikCheckbox = ({ field, form: { touched, errors }, disableError = false, ...props }) => {
  const { t } = useI18n();
  const error = (getIn(touched, field.name) && getIn(errors, field.name));
  return (
    <CheckboxInput
      {...field}
      {...props}
      error={error ? t(error) : undefined}
      disableError={disableError}
    />
  );
};

FormikCheckbox.propTypes = {
  field: PropTypes.object.isRequired,
  form: PropTypes.object.isRequired,
  disableError: PropTypes.bool,
};

const CheckboxField = props => (
  <Field component={FormikCheckbox} {...props} />
);

export default CheckboxField;
