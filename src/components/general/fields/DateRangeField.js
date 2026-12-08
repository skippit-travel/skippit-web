import PropTypes from 'prop-types';
import { getIn, useFormikContext } from 'formik';
import DateRangeInput from 'components/general/inputs/DateRangeInput';

const DateRangeField = ({ startName, endName, startLabel, endLabel, ...props }) => {
  const form = useFormikContext();
  const error = name => (getIn(form.touched, name) && getIn(form.errors, name)) || undefined;
  const toDate = value => (value ? new Date(value) : null);
  return (
    <DateRangeInput
      {...props}
      labels={{ start: startLabel, end: endLabel }}
      names={{ start: startName, end: endName }}
      errors={{ start: error(startName), end: error(endName) }}
      value={[toDate(getIn(form.values, startName)), toDate(getIn(form.values, endName))]}
      onChange={([start, end]) => {
        form.setFieldValue(startName, start);
        form.setFieldValue(endName, end);
        form.setFieldTouched(startName, true, false);
        form.setFieldTouched(endName, true, false);
      }}
    />
  );
};

DateRangeField.propTypes = {
  startName: PropTypes.string.isRequired,
  endName: PropTypes.string.isRequired,
  startLabel: PropTypes.string,
  endLabel: PropTypes.string,
};

export default DateRangeField;
