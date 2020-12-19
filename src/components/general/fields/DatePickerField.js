import PropTypes from 'prop-types';
import { Field, getIn } from 'formik';
import DatePickerInput from 'components/general/inputs/DatePickerInput';

const FormikDatePicker = ({ field, form: { touched, errors, setFieldValue }, ...props }) => {
  const error = (getIn(touched, field.name) && getIn(errors, field.name));
  return (
    <DatePickerInput
      {...field}
      {...props}
      onChange={date => setFieldValue(field.name, date, true)}
      error={error}
    />
  );
};

FormikDatePicker.propTypes = {
  field: PropTypes.object.isRequired,
  form: PropTypes.object.isRequired,
};

const DatePickerField = props => (
  <Field component={FormikDatePicker} {...props} />
);

export default DatePickerField;
