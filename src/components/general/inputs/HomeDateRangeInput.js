import PropTypes from 'prop-types';
import useWindowSize from 'hooks/general/useWindowSize';
import TextField from '@mui/material/TextField';
import BorderSpacer from 'components/general/BorderSpacer';
import { DateRangePicker } from '@mui/x-date-pickers-pro/DateRangePicker';
import styled from 'styled-components';

const DateRangePickerSC = styled(DateRangePicker)`
  && {
    gap: ${(props) => props.theme.space.xsmall};

    ${({ theme }) => theme.media.desktop`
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
    //background-color: #fff;
    margin-left: 0;
  }
  
  .MuiFormControl-root {
    background-color: #fff;
  }

  .MuiFormLabel-filled {
    display: none;
  }

  .MuiInputBase-root {
    background-color: #fff;
  }
  
  .MuiInputBase-input {
    caret-color: transparent;
  }

  ${({ theme }) => theme.media.desktop`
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
      // value={props.value?.toLowerCase() === props.placeholder?.toLowerCase() ? undefined : props.value}
    />
  )
};

const Separator = props => {
  const { isMobile } = useWindowSize();
  if (isMobile) return null;
  return (
    <SeparatorSC {...props} />
  )
}

const DateRangeInput = ({
  open,
  value,
  errors = {},
  variant = "outlined",
  disablePast = false,
  shouldDisableDate = () => {},
  onOpen,
  onClose,
  onBlur = () => {},
  onChange = () => {},
  startName,
  endName,
  startLabel,
  endLabel,
  className = "",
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
        fieldSeparator: Separator,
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
  open: PropTypes.bool,
  value: PropTypes.arrayOf(PropTypes.instanceOf(Date)).isRequired,
  errors: PropTypes.shape({
    start: PropTypes.string,
    end: PropTypes.string,
  }),
  variant: PropTypes.oneOf(["standard", "outlined", "filled"]),
  disablePast: PropTypes.bool,
  shouldDisableDate: PropTypes.func,
  onOpen: PropTypes.func,
  onClose: PropTypes.func,
  onBlur: PropTypes.func,
  onChange: PropTypes.func,
  startName: PropTypes.string.isRequired,
  endName: PropTypes.string.isRequired,
  startLabel: PropTypes.string,
  endLabel: PropTypes.string,
  className: PropTypes.string,
};

export default DateRangeInput;
