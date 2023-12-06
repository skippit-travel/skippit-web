import PropTypes from 'prop-types';
import useI18n from 'i18n/useI18n';
import { Field, getIn } from 'formik';
import SelectInputWithAllOption from 'components/general/inputs/SelectInputWithAllOption';

const FormikSelectWithAllOption = ({ field, form: { touched, errors }, ...props }) => {
  const { t } = useI18n();
  const error = (getIn(touched, field.name) && getIn(errors, field.name));
  return (
    <SelectInputWithAllOption
      {...field}
      {...props}
      error={error ? t(error) : undefined}
    />
  );
};

FormikSelectWithAllOption.propTypes = {
  field: PropTypes.object.isRequired,
  form: PropTypes.object.isRequired,
};

const SelectWithAllOptionField = props => (
  <Field component={FormikSelectWithAllOption} {...props} />
);

export default SelectWithAllOptionField;
