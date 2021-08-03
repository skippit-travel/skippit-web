import PropTypes from 'prop-types';
import { Field, getIn } from 'formik';
import DateRangeInput from 'components/general/inputs/DateRangeInput';

const FormikDateRange = ({ startName, endName, field, form, ...props }) => {
  const errorStart = getIn(form.touched, startName) && getIn(form.errors, startName);
  const errorEnd = getIn(form.touched, endName) && getIn(form.errors, endName);
  const valueStart = form.values[startName] ? new Date(form.values[startName]) : null;
  const valueEnd = form.values[endName] ? new Date(form.values[endName]) : null;
  return (
    <DateRangeInput
      {...field}
      {...props}
      errors={{
        start: errorStart,
        end: errorEnd,
      }}
      value={[valueStart, valueEnd]}
      onChange={([startValue, endValue]) => {
        form.setFieldValue(startName, startValue);
        form.setFieldValue(endName, endValue);
        form.setFieldTouched(startName, true);
        form.setFieldTouched(endName, true);
      }}
      onClose={() => {
        form.setFieldTouched(startName, true);
        form.setFieldTouched(endName, true);
        props.onClose?.();
      }}
    />
  );
};

FormikDateRange.propTypes = {
  startName: PropTypes.string.isRequired,
  endName: PropTypes.string.isRequired,
  field: PropTypes.object.isRequired,
  form: PropTypes.object.isRequired,
  onClose: PropTypes.func,
};
FormikDateRange.defaultProps = {
  onClose: () => {},
};

const DateRangeField = props => (
  <Field component={FormikDateRange} {...props} />
);

export default DateRangeField;
