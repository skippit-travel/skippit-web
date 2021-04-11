import PropTypes from 'prop-types';
import TextField from '@material-ui/core/TextField';
import DateRangePicker from '@material-ui/lab/DateRangePicker';
import DateRangeDelimiter from '@material-ui/lab/DateRangeDelimiter';
import styled from 'styled-components';

const DelimiterSC = styled(DateRangeDelimiter)`
  width: ${props => props.theme.space.small};
`;

const TextFieldSC = styled(TextField)`
  && {
    background-color: #fff;
    width: 100%;
  }
`;

const DateRangeInput = ({ value, errors, variant, disablePast, shouldDisableDate, onBlur, onChange, className }) => (
  <DateRangePicker
    startText="Check-in"
    endText="Check-out"
    value={value}
    inputFormat="dd/MM/yyyy"
    disablePast={disablePast}
    shouldDisableDate={shouldDisableDate}
    onBlur={onBlur}
    onChange={onChange}
    className={className}
    renderInput={(startProps, endProps) => (
      <>
        <TextFieldSC
          {...startProps}
          error={!!errors.start}
          variant={variant}
          helperText={errors.start ?? ''}
        />
        <DelimiterSC />
        <TextFieldSC
          {...endProps}
          error={!!errors.end}
          variant={variant}
          helperText={errors.end ?? ''}
        />
      </>
    )}
  />
);

DateRangeInput.propTypes = {
  value: PropTypes.arrayOf(PropTypes.instanceOf(Date)).isRequired,
  errors: PropTypes.shape({
    start: PropTypes.string,
    end: PropTypes.string,
  }),
  variant: PropTypes.oneOf(['standard', 'outlined', 'filled']),
  disablePast: PropTypes.bool,
  shouldDisableDate: PropTypes.func,
  onBlur: PropTypes.func,
  onChange: PropTypes.func,
  className: PropTypes.string,
};

DateRangeInput.defaultProps = {
  errors: {},
  variant: 'outlined',
  disablePast: false,
  shouldDisableDate: () => {},
  onBlur: () => {},
  onChange: () => {},
  className: '',
};

export default DateRangeInput;
