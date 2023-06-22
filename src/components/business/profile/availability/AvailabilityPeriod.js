import PropTypes from 'prop-types';
import Button from 'components/general/button';
import CloseIcon from '@mui/icons-material/Close';
import { NumberField } from 'components/general/fields';
import { SelectDay } from 'components/general/inputs';
import useAvailabilityPeriod from 'components/business/profile/availability/useAvailabilityPeriod';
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

const AvailabilityPeriod = ({ name, items, disabledDays, onDayChange, onRemove }) => {
  const {
    activeMonth,
    onChangeActiveMonth,
    selectActiveMonth,
    clearActiveMonth
  } = useAvailabilityPeriod(items, disabledDays, onDayChange);

  return (
    <AvailabilityItemSC>
      <SelectDay
        value={items}
        month={activeMonth}
        onDayChange={onDayChange}
        disabledDays={disabledDays}
        onMonthChange={onChangeActiveMonth}
      />
      <AvailabilityItemRightSC>
        <ButtonSC
          type="button"
          variant="outlined"
          onClick={selectActiveMonth}
        >
          Select Month
        </ButtonSC>
        <ButtonSC
          type="button"
          variant="outlined"
          color="error"
          onClick={clearActiveMonth}
        >
          Clear Month
        </ButtonSC>
        <NumberField
          name={`${name}.amount`}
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

AvailabilityPeriod.propTypes = {
  name: PropTypes.string.isRequired,
  items: PropTypes.array.isRequired,
  disabledDays: PropTypes.array,
  onDayChange: PropTypes.func.isRequired,
  onRemove: PropTypes.func.isRequired,
};

export default AvailabilityPeriod;
