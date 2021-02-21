import PropTypes from 'prop-types';
import { useMemo } from 'react';
import { Field, getIn } from 'formik';
import DateRangeInput from 'components/general/inputs/DateRangeInput';

const FormikDateRange = ({ startName, endName, field, form, ...props }) => {
  const error = (getIn(form.touched, field.name) && getIn(form.errors, field.name));
  const value = useMemo(() => [form.values[startName] ?? null, form.values[endName] ?? null], [startName, endName, form.values]);
  return (
    <DateRangeInput
      {...field}
      {...props}
      value={value}
      errors={error}
      onChange={([startValue, endValue]) => {
        form.setFieldValue(startName, startValue);
        form.setFieldValue(endName, endValue)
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
