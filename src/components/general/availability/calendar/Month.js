import PropTypes from 'prop-types';
import { useMemo } from 'react';
import { darken } from 'polished';
import useI18n from 'i18n/useI18n';
import { RefShape } from 'utils/shapes/general';
import {addDays, endOfMonth, endOfWeek, format, isSameMonth, startOfMonth, startOfWeek, equalDateNoTime, nowNoTime, isBeforeNoTime} from 'utils/date';
import MonthHeader from 'components/general/availability/calendar/MonthHeader';
import styled from 'styled-components';

const MonthSC = styled.div`
    border: 1px solid #eee;
`;
const MonthContentSC = styled.div``;
const WeekSC = styled.div`
    display: flex;
    justify-content: space-between;
    &:not(:last-child) {
        border-bottom: 1px solid #eee;
    }
`;
const CellSC = styled.button`
    height: 100px;
    flex-grow: 1;
    flex-basis: 0;
    max-width: 100%;
    display: flex;
    flex-direction: column;
    outline: 0;

    &:not(.disabled) {
        cursor: pointer;
    }
    &:not(:last-child) {
        border-right: 1px solid #eee;
    }
    &.disabled {
        color: #ccc;
        background-color: rgba(245, 245, 245, 0.3);
    }
    &.selected,
    &.in-hover-range {
        font-weight: 600;
        background-color: rgba(25, 118, 210, 0.12);
    }
    &.hover:not(.disabled),
    &:hover:not(.disabled) {
        background-color: #CADFF6;
    }
    &.selected.start,
    &.selected.end {
        color: #eee;
        font-weight: 600;
        //background-color: #1565c0;
        background-color: #2883e7;
    }

    .cell__day {
        width: 100%;
        padding: 10px 15px;
        align-self: center;
        background-color: rgb(250, 255, 255);
    }
    &.hover:not(.disabled) .cell__day,
    &:hover:not(.disabled) .cell__day {
        background-color: ${darken(0.05, '#CADFF6')};
    }
    &.selected .cell__day,
    &.in-hover-range .cell__day {
        background-color: rgba(25, 118, 210, 0.17);
    }
    &.selected.start .cell__day,
    &.selected.end .cell__day {
        background-color: ${darken(0.05, '#2883e7')};
    }
`;
const CellDetailsSC = styled.div`
    flex: 1;
    width: 100%;
    padding: 10px 15px;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    ${props => props.$isMobile && `
        padding: 10px 5px;
        align-items: flex-end;
    `}
`;
const CellLabelValueSC = styled.div`
    display: flex;
    align-items: center;
    justify-content: space-between;
    font-size: ${props => props.theme.font.size.xsmall};
    .label {
        font-style: italic;
        &.final {
            font-weight: 600;
        }
    }
    .minus {
        display: none;
    }
    .value {
        color: #666;
        font-style: italic;
        &.final {
            color: #555;
            font-weight: 600;
        }
    }
    &.selected.start .value,
    &.selected.end .value {
        color: #eee;
    }
    ${props => props.$isMobile && `
        font-size: ${props.theme.font.size.xxsmall};
        .label {
            display: none;
        }
        .initial {
            text-decoration: line-through;
        }
        .minus {
            display: initial;
            color: #666;
        }
    `}
`;

const DATE_FORMAT = "d";

const Month = ({ contentRef, month, hoverDate, startDate, endDate, availabilityDates, isHoverMode, isMobile, isInRange, isSelected, onDateClick, handleDateHover }) => {
  const { t } = useI18n();

  const weeks = useMemo(() => {
    let currentMonth = nowNoTime();
    if (month && typeof month === 'number') {
      currentMonth = new Date(nowNoTime().setMonth(month));
    }
    if (month instanceof Date) {
      currentMonth = month;
    }

    const monthStart = startOfMonth(currentMonth);
    const monthEnd = endOfMonth(monthStart);
    const startDate = startOfWeek(monthStart);
    const endDate = endOfWeek(monthEnd);

    const _weeks = [];
    let dayIndex = startDate;
    while (dayIndex <= endDate) {
      let weekDays = [];
      for (let i = 0; i < 7; i++) {
        if (isSameMonth(dayIndex, currentMonth)) {
          if (isBeforeNoTime(dayIndex, nowNoTime())) {
            weekDays.push({ date: dayIndex, label: format(dayIndex, DATE_FORMAT), isDisabled: true });
          }
          else {
            weekDays.push({ date: dayIndex, label: format(dayIndex, DATE_FORMAT) });
          }
        }
        else {
          weekDays.push({ date: dayIndex, isEmpty: true, isDisabled: true });
        }
        dayIndex = addDays(dayIndex, 1);
      }
      _weeks.push({ date: dayIndex, days: weekDays });
    }

    return _weeks;
  }, [month]);

  function getDateClasses(day) {
    const classes = [];
    if (day.isDisabled) classes.push('disabled');
    if (isSelected(day.date)) classes.push('selected');
    if (equalDateNoTime(day.date, hoverDate)) classes.push('hover');
    if (isInRange(day.date)) classes.push('in-hover-range')
    if (equalDateNoTime(day.date, startDate)) classes.push('start');
    if (equalDateNoTime(day.date, endDate)) classes.push('end');
    return classes.join(' ');
  }

  return (
    <MonthSC>
      <MonthHeader isMobile={isMobile} />
      <MonthContentSC ref={contentRef}>
        {
          weeks.map(week => (
            <WeekSC key={week.date}>
              {
                week.days.map(day => {
                  const availability = availabilityDates.filter(av => equalDateNoTime(av.date, day.date))?.[0] ?? {};
                  return (
                    <CellSC
                      key={day.date}
                      className={getDateClasses(day)}
                      onClick={() => !day.isEmpty && !day.isDisabled && onDateClick(day.date)}
                      onMouseEnter={isHoverMode ? () => handleDateHover(!day.isEmpty && !day.isDisabled ? day.date : null) : undefined}
                      onMouseLeave={isHoverMode ? () => handleDateHover(null) : undefined}
                    >
                      {
                        !day.isEmpty && (
                          <>
                            <span className="cell__day">{day.label}</span>
                            <CellDetailsSC $isMobile={isMobile}>
                              <CellLabelValueSC className={getDateClasses(day)} $isMobile={isMobile}>
                                {!!availability.amount && <>
                                  <span className="label">{t('Month.initial')}</span>
                                  <span className="value initial">&euro; {availability.amount}</span>
                                </>}
                              </CellLabelValueSC>
                              <CellLabelValueSC className={getDateClasses(day)} $isMobile={isMobile}>
                                { !!availability.discount && <>
                                  <span className="label">{t('Month.discount')}</span>
                                  <span className="minus">-</span>
                                  <span className="value">{availability.discount} %</span>
                                </>}
                              </CellLabelValueSC>
                              <CellLabelValueSC className={getDateClasses(day)} $isMobile={isMobile}>
                                { !!availability.discount && <>
                                  <span className="label final">{t('Month.final')}</span>
                                  <span className="value final">&euro; {availability.amountFinal}</span>
                                </>}
                              </CellLabelValueSC>
                            </CellDetailsSC>
                          </>
                        )
                      }
                    </CellSC>
                  )
                })
              }
            </WeekSC>
          ))
        }
      </MonthContentSC>
    </MonthSC>
  );
};

Month.propTypes = {
  contentRef: RefShape,
  month: PropTypes.oneOfType([PropTypes.number, PropTypes.instanceOf(Date)]),
  hoverDate: PropTypes.instanceOf(Date),
  startDate: PropTypes.instanceOf(Date),
  endDate: PropTypes.instanceOf(Date),
  availabilityDates: PropTypes.arrayOf(PropTypes.shape({
    date: PropTypes.instanceOf(Date),
    amount: PropTypes.number,
    discount: PropTypes.number,
    amountFinal: PropTypes.number
  })),
  isHoverMode: PropTypes.bool.isRequired,
  isMobile: PropTypes.bool,
  isInRange: PropTypes.func.isRequired,
  isSelected: PropTypes.func.isRequired,
  onDateClick: PropTypes.func.isRequired,
  handleDateHover: PropTypes.func.isRequired,
};

export default Month;
