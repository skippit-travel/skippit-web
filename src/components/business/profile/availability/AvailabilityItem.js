import PropTypes from 'prop-types';
import { useState, useCallback } from 'react';
import { format, getMonthDates, equalDate } from 'utils/date';
import Button from 'components/general/button';
import CloseIcon from '@mui/icons-material/Close';
import { NumberField } from 'components/general/fields';
import { SelectDay } from 'components/general/inputs';
import styled from 'styled-components';

const AvailabilityItemSC = styled.div`
  display: flex;
  justify-content: space-between;
  position: relative;
  margin: ${props => props.theme.space.small} 0;
  padding: ${props => props.theme.space.xsmall};
  background: #fff;
  border-radius: max(0px,min(8px,((100vw - 4px) - 100%) * 9999)) / 8px;
  box-shadow: 0 1px 3px 0 rgba(0,0,0,0.2);
`;
const AvailabilityItemRightSC = styled.div`
  display: flex;
  flex-direction: column;
  padding: ${props => props.theme.space.xsmall};
`;
const ButtonSC = styled(Button)`
  && {
    margin-bottom: ${props => props.theme.space.small};
  }
`;
const CloseIconSC = styled(CloseIcon)`
  && {
    font-size: 14px;
  }
`;
const DeleteItemSC = styled.button`
  position: absolute;
  top: -10px;
  right: -10px;
  margin: 0;
  padding: 0;
  width: 25px;
  height: 25px;
  display: flex;
  justify-content: center;
  align-items: center;
  background: white;
  border: none;
  outline: 0;
  cursor: pointer;
  border-radius: 50%;
  box-shadow: 0 1px 2px rgba(0,0,0,0.1), 0 1px 3px rgba(0,0,0,0.2);
`;

const AvailabilityItem = ({ name, days, disabledDays, onDayChange, onRemove }) => {
  const [month, setMonth] = useState(new Date().getMonth());
  const [year, setYear] = useState(new Date().getFullYear());

  const selectMonth = useCallback(() => {
    const monthDays = getMonthDates(month, year);
    const values = [...days];
    monthDays.forEach(d => {
      // Only add the days that are not already selected
      const index = values.findIndex(v => equalDate(new Date(v.date), new Date(d)));
      if (index === -1) values.push({ date: format(d, 'yyyy-MM-dd') });
    });
    values.sort((d1, d2) => d1 - d2);
    onDayChange(values);
  }, [days, month, year, onDayChange]);

  const clearMonth = useCallback(() => {
    const monthDays = getMonthDates(month, year);
    const values = [...days];
    monthDays.forEach(d => {
      const index = values.findIndex(v => equalDate(new Date(v.date), new Date(d)));
      if (index !== -1) values.splice(index, 1);
    });
    values.sort((d1, d2) => d1 - d2);
    onDayChange(values);
  }, [days, month, year, onDayChange]);

  return (
    <AvailabilityItemSC>
      <SelectDay
        value={days}
        onDayChange={onDayChange}
        disabledDays={disabledDays}
        onMonthChange={date => {
          setMonth(date.getMonth());
          setYear(date.getFullYear());
        }}
      />
      <AvailabilityItemRightSC>
        <ButtonSC
          type="button"
          variant="outlined"
          onClick={selectMonth}
        >
          Select Month
        </ButtonSC>
        <ButtonSC
          type="button"
          variant="outlined"
          color="error"
          onClick={clearMonth}
        >
          Clear Month
        </ButtonSC>
        <NumberField
          name={`${name}.eurocents`}
          label="Price per day"
          type="currency"
          variant="outlined"
        />
      </AvailabilityItemRightSC>
      <DeleteItemSC
        type="button"
        onClick={onRemove}
      >
        <CloseIconSC />
      </DeleteItemSC>
    </AvailabilityItemSC>
  );
};

AvailabilityItem.propTypes = {
  name: PropTypes.string.isRequired,
  days: PropTypes.array.isRequired,
  onDayChange: PropTypes.func.isRequired,
  onRemove: PropTypes.func.isRequired,
};

export default AvailabilityItem;
