import PropTypes from 'prop-types';
import TextField from '@mui/material/TextField';
import { DateRangePicker } from '@mui/x-date-pickers-pro/DateRangePicker';
import BorderSpacer from 'components/general/BorderSpacer';
import styled from 'styled-components';

const DateRangePickerSC = styled(DateRangePicker)`
  && {
    gap: ${(props) => props.theme.space.xsmall};

    ${({ theme }) => theme.breakpoints.desktop`
    padding-left: 1em;
  `}
  }
`;

const SeparatorSC = styled(BorderSpacer)`
  && {
    margin: 0;
  }
`;

const TextFieldSC = styled(TextField)`
  && {
    background-color: #fff;
    margin-left: 0;
  }
  
  .MuiFormControl-root {
    background-color: #fff;
  }

  .MuiFormLabel-filled {
    display: none;
  }

  .MuiInputBase-input {
    caret-color: transparent;
  }

  ${({ theme }) => theme.breakpoints.desktop`
    && {
      width: 100%;
    }
    .MuiInputBase-input {
      background-color: #fff;
      cursor: pointer;
    }
    .MuiOutlinedInput-notchedOutline {
      border: 0;
    }
  `}
`;

const TextFieldInput = props => {
  return (
    <TextFieldSC
      {...props}
      value={props.value?.toLowerCase() === props.placeholder?.toLowerCase() ? undefined : props.value}
    />
  )
}

const DateRangeInput = ({
  open,
  value,
  errors,
  variant,
  disablePast,
  shouldDisableDate,
  onOpen,
  onClose,
  onBlur,
  onChange,
  className,
  startName,
  endName,
  startLabel,
  endLabel,
}) => {
  return (
    <DateRangePickerSC
      open={open}
      value={value}
      format="dd-MM-yyyy"
      localeText={{ start: startLabel, end: endLabel }}
      disablePast={disablePast}
      shouldDisableDate={shouldDisableDate}
      onOpen={onOpen}
      onClose={onClose}
      onBlur={onBlur}
      onChange={onChange}
      className={className}
      slots={{
        textField: TextFieldInput,
        fieldSeparator: SeparatorSC,
      }}
      slotProps={{
        textField: (props) => ({
          name: props.position === 'start' ? startName : endName,
          helperText: props.position === 'start' ? errors.start : errors.end,
          variant,
          InputLabelProps: {
            shrink: false,
          },
        }),
        fieldSeparator: {
          hideOnMobile: true
        }
      }}
    />
  );
};

DateRangeInput.propTypes = {
  value: PropTypes.arrayOf(PropTypes.instanceOf(Date)).isRequired,
  errors: PropTypes.shape({
    start: PropTypes.string,
    end: PropTypes.string,
  }),
  variant: PropTypes.oneOf(["standard", "outlined", "filled"]),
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
  variant: "outlined",
  disablePast: false,
  shouldDisableDate: () => {},
  onBlur: () => {},
  onChange: () => {},
  className: "",
};

export default DateRangeInput;
