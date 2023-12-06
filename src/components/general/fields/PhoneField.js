import PropTypes from 'prop-types';
import { Field } from 'formik';
import useI18n from 'i18n/useI18n';
import { PhoneInput } from 'components/general/inputs';

const FormikPhone = ({ field, form: { touched, errors }, ...props }) => {
  // const error = (getIn(touched, field.name) && getIn(errors, field.name));
  const { t } = useI18n();
  const error = touched[field.name] && errors[field.name];
  return (
    <PhoneInput
      {...field}
      {...props}
      error={error ? t(error) : undefined}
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
