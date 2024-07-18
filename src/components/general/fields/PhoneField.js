import PropTypes from 'prop-types';
import useI18n from 'i18n/useI18n';
import { Field, getIn } from 'formik';
import { PhoneInput } from 'components/general/inputs';

const FormikPhone = ({ field, form: { touched, errors }, ...props }) => {
  const { t } = useI18n();
  const error = getIn(touched, field.name.split('.')) && getIn(errors, field.name.split('.'));
  return <PhoneInput {...field} {...props} error={error ? t(error) : undefined} />;
};

FormikPhone.propTypes = {
  field: PropTypes.object.isRequired,
  form: PropTypes.object.isRequired,
};

const PhoneField = props => <Field component={FormikPhone} {...props} />;

export default PhoneField;
