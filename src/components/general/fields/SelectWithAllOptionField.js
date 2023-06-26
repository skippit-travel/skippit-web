import PropTypes from 'prop-types';
import { Field, getIn } from 'formik';
import SelectInputWithAllOption from 'components/general/inputs/SelectInputWithAllOption';

const FormikSelectWithAllOption = ({ field, form: { touched, errors }, ...props }) => {
  const error = (getIn(touched, field.name) && getIn(errors, field.name));
  return (
    <SelectInputWithAllOption
      {...field}
      {...props}
      error={error}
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
