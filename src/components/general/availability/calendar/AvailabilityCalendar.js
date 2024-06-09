import PropTypes from 'prop-types';
import useI18n from 'i18n/useI18n';
import { format, addMonths } from 'utils/date';
import { ScreenSize } from 'utils/media-queries';
import useWindowSize from 'hooks/general/useWindowSize';
import Button from 'components/general/button';
import Month from 'components/general/availability/calendar/Month';
import CostModal from 'components/general/availability/calendar/CostModal';
import { NavigateBeforeIcon, NavigateNextIcon } from 'components/general/icons';
import useAvailabilityCalendar from 'components/general/availability/calendar/useAvailabilityCalendar';
import styled from 'styled-components';

const CalendarSC = styled.div``;
const HeaderSC = styled.header`
    display: flex;
    align-items: center;
    gap: ${props => props.theme.space.small};
    margin-bottom: ${props => props.theme.space.xsmall};
    ${props => props.$isMobile && `
        flex-direction: column;
        align-items: stretch;
    `}
`;
const NavigationSC = styled.div`
    display: flex;
    align-items: center;
    gap: ${props => props.theme.space.small};
    ${props => props.$isMobile && `
        justify-content: space-between;
    `}
`;
const NavigationMonthSC = styled.span`
    width: 150px;
    display: flex;
    justify-content: center;
`;
const NavigationButtonSC = styled.button`
    width: 50px;
    height: 50px;
    cursor: pointer;
    &:hover {
        background-color: #CADFF6;
    }
`;
const ActionsSC = styled.div`
    margin-left: auto;
    display: flex;
    gap: ${props => props.theme.space.small};
    ${props => props.$isMobile && `
        margin-left: 0;
        justify-content: space-between;
    `}
`;
const MonthContainerSC = styled.div`
    display: flex;
    flex-direction: column;
    gap: ${props => props.theme.space.small};
`;

const AvailabilityCalendar = ({ data, onSubmit, onClear }) => {
  const { t } = useI18n();
  const { screen } = useWindowSize();
  console.log()
  const isMobile = !!screen?.check(ScreenSize.mobileSmall, ScreenSize.mobile, ScreenSize.tablet);
  const {
    hoverRef,
    currentMonth,
    startDate,
    endDate,
    hoverDate,
    isCostOpen,
    setCurrentMonth,

    isHoverMode,
    isInRange,
    isSelected,

    handleDateHover,
    handleSelectMonth,
    handleSelectSeason,
    handleClearCalendar,
    handleCostClose,
    handleCostSubmit,

    onDateClick
  } = useAvailabilityCalendar(onSubmit, onClear);

  return (
    <CalendarSC>
      <HeaderSC $isMobile={isMobile}>
        <NavigationSC $isMobile={isMobile}>
          <NavigationButtonSC onClick={() => setCurrentMonth(state => addMonths(state, -1))}>
            <NavigateBeforeIcon />
          </NavigationButtonSC>
          <NavigationMonthSC>{format(currentMonth, 'MMMM yyyy')}</NavigationMonthSC>
          <NavigationButtonSC onClick={() => setCurrentMonth(state => addMonths(state, 1))}>
            <NavigateNextIcon />
          </NavigationButtonSC>
          <Button onClick={() => setCurrentMonth(new Date())}>{t('AvailabilityCalendar.today')}</Button>
        </NavigationSC>
        <ActionsSC $isMobile={isMobile}>
          <Button onClick={handleSelectMonth}>{t('AvailabilityCalendar.select.month')}</Button>
          <Button onClick={handleSelectSeason}>{t('AvailabilityCalendar.select.season')}</Button>
          <Button color="error" onClick={handleClearCalendar}>{t('AvailabilityCalendar.clear')}</Button>
        </ActionsSC>
      </HeaderSC>
      <MonthContainerSC>
        <Month
          contentRef={hoverRef}
          month={currentMonth}
          hoverDate={hoverDate}
          startDate={startDate}
          endDate={endDate}
          availabilityDates={data}
          isHoverMode={isHoverMode}
          isMobile={isMobile}
          isInRange={isInRange}
          isSelected={isSelected}
          onDateClick={onDateClick}
          handleDateHover={handleDateHover}
        />
      </MonthContainerSC>
      <CostModal
        isOpen={isCostOpen}
        isMobile={isMobile}
        handleClose={handleCostClose}
        handleSubmit={handleCostSubmit}
      />
    </CalendarSC>
  );
};

AvailabilityCalendar.propTypes = {
  data: PropTypes.arrayOf(PropTypes.shape({
    date: PropTypes.instanceOf(Date).isRequired,
    amount: PropTypes.number.isRequired,
    discount: PropTypes.number,
    amountFinal: PropTypes.number
  })).isRequired,
  onSubmit: PropTypes.func.isRequired,
  onClear: PropTypes.func.isRequired
};

export default AvailabilityCalendar;