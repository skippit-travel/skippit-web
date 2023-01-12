import PropTypes from "prop-types";
import TextField from "@mui/material/TextField";
import { DateRangePicker } from '@mui/x-date-pickers-pro/DateRangePicker';
import BorderSpacer from "components/general/BorderSpacer";
import styled from "styled-components";
import { useRef } from "react";

const DateRangePickerSC = styled(DateRangePicker)`
  && {
    background-color: #fff;
  }
`;

const RangeInputContainerSC = styled.div`
  display: flex;
  gap: ${(props) => props.theme.space.xsmall};

  ${({ theme }) => theme.breakpoints.desktop`
    padding-left: 1em;
  `}
`;

const TextFieldSC = styled(TextField)`
  .MuiOutlinedInput-root {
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

const DateRangeInput = ({
  value,
  errors,
  variant,
  disablePast,
  shouldDisableDate,
  onBlur,
  onChange,
  className,
  startName,
  endName,
}) => {
  const startRef = useRef(null);
  const endRef = useRef(null);

  return (
    <DateRangePickerSC
      startText="Check-in"
      endText="Check-out"
      value={value}
      inputFormat="dd/MM/yyyy"
      disablePast={disablePast}
      shouldDisableDate={shouldDisableDate}
      onBlur={onBlur}
      onChange={onChange}
      className={className}
      onClose={() => startRef.current.blur() || endRef.current.blur()}
      renderInput={(startProps, endProps) => (
        <RangeInputContainerSC>
          <TextFieldSC
            {...startProps}
            name={startName}
            variant={variant}
            helperText={errors.start ?? ""}
            autoComplete="off"
            InputLabelProps={{
              shrink: false,
            }}
            InputProps={{
              onKeyDown: (e) => e.preventDefault(),
            }}
            inputRef={startRef}
          />
          <BorderSpacer />
          <TextFieldSC
            {...endProps}
            name={endName}
            variant={variant}
            helperText={errors.end ?? ""}
            autoComplete="off"
            InputLabelProps={{
              shrink: false,
            }}
            InputProps={{
              onKeyDown: (e) => e.preventDefault(),
            }}
            inputRef={endRef}
          />
        </RangeInputContainerSC>
      )}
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
