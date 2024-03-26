import PropTypes from 'prop-types';
import { Field } from 'formik';
import HomeDateRangeInput from 'components/general/inputs/HomeDateRangeInput';

const FormikDateRange = ({ startName, endName, field, form, setValues, ...props }) => {
  const valueStart = form.values[startName] ? new Date(form.values[startName]) : null;
  const valueEnd = form.values[endName] ? new Date(form.values[endName]) : null;

  return (
    <HomeDateRangeInput
      {...field}
      {...props}
      startName={startName}
      endName={endName}
      value={[valueStart, valueEnd]}
      onChange={([startValue, endValue]) => {
        if (startValue) {
          form.setFieldTouched(startName, true);
          form.setFieldValue(startName, startValue);
          setValues(state => ({ ...state, from: startValue}));
        }
        if (endValue) {
          form.setFieldTouched(endName, true);
          form.setFieldValue(endName, endValue);
          setValues(state => ({ ...state, to: endValue}));
        }
      }}
    />
  );
};

FormikDateRange.propTypes = {
  startName: PropTypes.string.isRequired,
  endName: PropTypes.string.isRequired,
  field: PropTypes.object.isRequired,
  form: PropTypes.object.isRequired,
  setValues: PropTypes.func.isRequired,
  onClose: PropTypes.func.isRequired,
};

const DateRangeField = props => (
  <Field component={FormikDateRange} {...props} />
);

export default DateRangeField;
