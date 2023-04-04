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

const TextFieldInput = props => {
  let value = '';
  if ( // Check if there is a value for start or end. if yes set the value else leave it undefined
    (props.ownerState.position === 'start' && props.ownerState.value[0] !== null) ||
    (props.ownerState.position === 'end' && props.ownerState.value[1] !== null)
  ) {
    value = props.value;
  }
  return (
    <TextFieldSC
      {...props}
      value={value}
    />
  )
};

const DateRangeInput = ({
  open,
  value,
  labels = {},
  errors = {},
  variant = 'outlined',
  disablePast = false,
  shouldDisableDate = () => {},
  onOpen = () => {},
  onClose = () => {},
  onBlur = () => {},
  onChange = () => {},
  className = '',
}) => (
  <DateRangePicker
    open={open}
    startText="Check-in"
    endText="Check-out"
    value={value}
    localeText={labels}
    inputFormat="dd/MM/yyyy"
    disablePast={disablePast}
    shouldDisableDate={shouldDisableDate}
    onOpen={onOpen}
    onClose={onClose}
    onBlur={onBlur}
    onChange={onChange}
    className={className}
    slots={{
      textField: TextFieldInput,
      fieldSeparator: () => undefined,
    }}

    slotProps={{
      textField: (props) => ({
        // name: props.position === 'start' ? startName : endName,
        helperText: props.position === 'start' ? errors.start : errors.end,
        variant,
      }),
    }}


    // renderInput={(startProps, endProps) => (
    //   <RangeInputContainerSC>
    //     <TextFieldSC
    //       {...startProps}
    //       ref={startRef}
    //       error={!!errors.start}
    //       variant={variant}
    //       helperText={errors.start ?? ''}
    //       InputProps={{
    //         onKeyDown: (e) => e.preventDefault()
    //       }}
    //     />
    //     <TextFieldSC
    //       {...endProps}
    //       ref={endRef}
    //       error={!!errors.end}
    //       variant={variant}
    //       helperText={errors.end ?? ''}
    //       InputProps={{
    //         onKeyDown: (e) => e.preventDefault()
    //       }}
    //     />
    //   </RangeInputContainerSC>
    // )}
  />
);

DateRangeInput.propTypes = {
  value: PropTypes.arrayOf(PropTypes.instanceOf(Date)).isRequired,
  labels: PropTypes.shape({
    start: PropTypes.string,
    end: PropTypes.string,
  }),
  errors: PropTypes.shape({
    start: PropTypes.string,
    end: PropTypes.string,
  }),
  variant: PropTypes.oneOf(['standard', 'outlined', 'filled']),
  disablePast: PropTypes.bool,
  shouldDisableDate: PropTypes.func,
  onOpen: PropTypes.func,
  onClose: PropTypes.func,
  onBlur: PropTypes.func,
  onChange: PropTypes.func,
  className: PropTypes.string,
};

export default DateRangeInput;
