import PropTypes from 'prop-types';
import TextField from '@material-ui/core/TextField';
import DateRangePicker from '@material-ui/lab/DateRangePicker';
import styled from 'styled-components';

const RangeInputContainerSC = styled.div`
  display: flex;
  gap: ${props => props.theme.space.small};
`;

const TextFieldSC = styled(TextField)`
  && {
    background-color: #fff;
    width: 100%;
  }
  .MuiOutlinedInput-notchedOutline {
    border: 0;
  }

  .MuiInputBase-input {
    cursor: pointer;
  }

  .MuiFormLabel-filled {
    display: none;
  }
`;

const BorderSpacer = styled.div`
  height: 30px;
  width: 1px;
  align-self: center;
  background-color: #DDDDDD;
`;

const DateRangeInput = ({ value, errors, variant, disablePast, shouldDisableDate, onBlur, onChange, className, startName, endName }) => (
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
          name={startName}
          variant={variant}
          helperText={errors.start ?? ''}
          autoComplete="off"
          InputLabelProps={{
            shrink: false,
          }}
        />
        <TextFieldSC
          {...endProps}
          name={endName}
          variant={variant}
          helperText={errors.end ?? ''}
          autoComplete="off"
          InputLabelProps={{
            shrink: false,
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
  startName: PropTypes.string.isRequired,
  endName: PropTypes.string.isRequired,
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
