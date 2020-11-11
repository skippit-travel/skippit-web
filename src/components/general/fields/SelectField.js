import PropTypes from 'prop-types';
import { Field, getIn } from 'formik';
import SelectInput from 'components/general/inputs/SelectInput';

const FormikSelect = ({ field, form: { touched, errors }, ...props }) => {
  const error = (getIn(touched, field.name) && getIn(errors, field.name));
  return (
    <SelectInput
      {...field}
      {...props}
      error={error}
    />
  );
};

FormikSelect.propTypes = {
  field: PropTypes.object.isRequired,
  form: PropTypes.object.isRequired,
};

const SelectField = props => (
  <Field component={FormikSelect} {...props} />
);

export default SelectField;
