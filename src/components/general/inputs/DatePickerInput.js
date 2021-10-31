import PropTypes from "prop-types";
import { useState } from "react";
import TextField from "@mui/material/TextField";
import DatePicker from "@mui/lab/DatePicker";
import styled from "styled-components";
import CalendarToday from "@mui/icons-material/CalendarToday";
import LocalizationProvider from "@mui/lab/LocalizationProvider";
import AdapterDateFns from "@mui/lab/AdapterDateFns";
import gbLocale from 'date-fns/locale/en-GB';

const TextFieldSC = styled(TextField)`
  .MuiInputBase-input {
    caret-color: transparent;
    cursor: pointer;
  }
`;

const DatePickerInput = ({
  name,
  label,
  value,
  error,
  openTo,
  maxDate,
  disablePast,
  onBlur,
  onChange,
  variant,
  inputProps,
}) => {
  const [datePickerOpen, setDatePickerOpen] = useState(false);
  return (
    <LocalizationProvider dateAdapter={AdapterDateFns} locale={gbLocale}>
      <DatePicker
        name={name}
        label={label}
        value={value}
        error={!!error}
        helperText={error}
        maxDate={maxDate}
        disablePast={disablePast}
        onBlur={onBlur}
        onChange={onChange}
        openTo={openTo}
        open={datePickerOpen}
        onClose={() => setDatePickerOpen(false)}
        renderInput={(props) => (
          <TextFieldSC
            {...props}
            variant={variant}
            helperText=""
            InputProps={{
              ...inputProps,
              endAdornment: <CalendarToday />,
              onClick: () => setDatePickerOpen(true),
            }}
          />
        )}
      />
    </LocalizationProvider>
  );
};

DatePickerInput.propTypes = {
  name: PropTypes.string.isRequired,
  label: PropTypes.string,
  value: PropTypes.instanceOf(Date),
  error: PropTypes.string,
  disablePast: PropTypes.bool,
  onBlur: PropTypes.func,
  onChange: PropTypes.func,
  variant: PropTypes.oneOf(["standard", "outlined", "filled"]),
};

DatePickerInput.defaultProps = {
  label: "",
  value: "",
  error: undefined,
  disablePast: false,
  onBlur: () => {},
  onChange: () => {},
  variant: "outlined",
};

export default DatePickerInput;
