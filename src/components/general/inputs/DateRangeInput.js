import PropTypes from 'prop-types';
import TextField from '@mui/material/TextField';
import { DateRangePicker } from '@mui/x-date-pickers-pro/DateRangePicker';
import styled from 'styled-components';

const RangeInputContainerSC = styled.div`
  display: flex;
  gap: ${props => props.theme.space.small};
`;

const TextFieldSC = styled(TextField)`
  .MuiInputBase-input {
    caret-color: transparent;
    cursor: pointer;
  }

  && {
    background-color: #fff;
    width: 100%;
  }
`;

const DateRangeInput = ({ value, errors, variant, disablePast, shouldDisableDate, onBlur, onChange, className, startRef, endRef }) => (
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
      <RangeInputContainerSC>
        <TextFieldSC
          {...startProps}
          ref={startRef}
          error={!!errors.start}
          variant={variant}
          helperText={errors.start ?? ''}
          InputProps={{
            onKeyDown: (e) => e.preventDefault()
          }}
        />
        <TextFieldSC
          {...endProps}
          ref={endRef}
          error={!!errors.end}
          variant={variant}
          helperText={errors.end ?? ''}
          InputProps={{
            onKeyDown: (e) => e.preventDefault()
          }}
        />
      </RangeInputContainerSC>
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
