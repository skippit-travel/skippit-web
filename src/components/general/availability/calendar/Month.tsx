import useI18n from 'i18n/useI18n';
import { Ref, useMemo } from 'react';
import {
  addDays,
  endOfMonth,
  endOfWeek,
  format,
  isSameMonth,
  startOfMonth,
  startOfWeek,
  equalDateNoTime,
  nowNoTime,
  isBeforeNoTime,
} from 'utils/date';
import MonthHeader from 'components/general/availability/calendar/MonthHeader';
import styles from 'components/general/availability/calendar/Month.module.css';

const DATE_FORMAT = 'd';

type Props = {
  contentRef: Ref<any>;
  month?: number | Date;
  hoverDate: Date | null;
  startDate: Date | null;
  endDate: Date | null;
  availabilityDates: {
    date: Date;
    amount: number;
    discount: number;
    amountFinal: number;
  }[];
  isHoverMode: boolean;
  isMobile?: boolean;
  isInRange: (date: Date) => boolean;
  isSelected: (date: Date) => boolean;
  onDateClick: (date: Date) => void;
  handleDateHover: (date: null | Date) => void;
};

type WeekDayDef = {
  date: Date;
  label?: string;
  isEmpty?: boolean;
  isDisabled?: boolean;
};

type WeekDef = {
  date: Date;
  days: WeekDayDef[];
};

const Month = ({
  contentRef,
  month,
  hoverDate,
  startDate,
  endDate,
  availabilityDates,
  isHoverMode,
  isMobile,
  isInRange,
  isSelected,
  onDateClick,
  handleDateHover,
}: Props) => {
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

    const _weeks: WeekDef[] = [];
    let dayIndex = startDate;
    while (dayIndex <= endDate) {
      let weekDays: WeekDayDef[] = [];
      for (let i = 0; i < 7; i++) {
        if (isSameMonth(dayIndex, currentMonth)) {
          if (isBeforeNoTime(dayIndex, nowNoTime())) {
            weekDays.push({ date: dayIndex, label: format(dayIndex, DATE_FORMAT), isDisabled: true });
          } else {
            weekDays.push({ date: dayIndex, label: format(dayIndex, DATE_FORMAT) });
          }
        } else {
          weekDays.push({ date: dayIndex, isEmpty: true, isDisabled: true });
        }
        dayIndex = addDays(dayIndex, 1);
      }
      _weeks.push({ date: dayIndex, days: weekDays });
    }

    return _weeks;
  }, [month]);

  const isMobileClass = isMobile ? styles.isMobile : '';
  function getDateClasses(day: WeekDayDef) {
    const classes = [];
    if (day.isDisabled) classes.push(styles.disabled);
    if (isSelected(day.date)) classes.push(styles.selected);
    if (equalDateNoTime(day.date, hoverDate)) classes.push(styles.hover);
    if (isInRange(day.date)) classes.push(styles.inHoverRange);
    if (equalDateNoTime(day.date, startDate)) classes.push(styles.start);
    if (equalDateNoTime(day.date, endDate)) classes.push(styles.end);
    return classes.join(' ');
  }

  return (
    <div className={styles.container}>
      <MonthHeader isMobile={isMobile} />
      <div ref={contentRef}>
        {weeks.map(week => (
          <div key={week.date.getTime()} className={styles.week}>
            {week.days.map(day => {
              const availability = availabilityDates.filter(av => equalDateNoTime(av.date, day.date))?.[0] ?? {};
              return (
                <button
                  key={day.date.getTime()}
                  className={`${styles.cell} ${getDateClasses(day)}`}
                  onClick={() => !day.isEmpty && !day.isDisabled && onDateClick(day.date)}
                  onMouseEnter={isHoverMode ? () => handleDateHover(!day.isEmpty && !day.isDisabled ? day.date : null) : undefined}
                  onMouseLeave={isHoverMode ? () => handleDateHover(null) : undefined}
                >
                  {!day.isEmpty && (
                    <>
                      <span className={styles.cellDay}>{day.label}</span>
                      <div className={`${styles.cellDetails} ${isMobileClass}`}>
                        <div className={`${styles.cellLabelValue} ${isMobileClass} ${getDateClasses(day)}`}>
                          {!!availability.amount && Boolean(availability.discount) && (
                            <>
                              <span className={styles.label}>{t('Month.initial')}</span>
                              <span className={`${styles.value} ${styles.initial}`}>&euro; {availability.amount}</span>
                            </>
                          )}
                        </div>
                        <div className={`${styles.cellLabelValue} ${isMobileClass} ${getDateClasses(day)}`}>
                          {Boolean(availability.discount) && (
                            <>
                              <span className={styles.label}>{t('Month.discount')}</span>
                              <span className={styles.minus}>-</span>
                              <span className={styles.value}>{availability.discount} %</span>
                            </>
                          )}
                        </div>
                        <div className={`${styles.cellLabelValue} ${isMobileClass} ${getDateClasses(day)}`}>
                          {Boolean(availability.amountFinal) && (
                            <>
                              <span className={`${styles.label} ${styles.final}`}>{t('Month.final')}</span>
                              <span className={`${styles.value} ${styles.final}`}>&euro; {availability.amountFinal}</span>
                            </>
                          )}
                        </div>
                      </div>
                    </>
                  )}
                </button>
              );
            })}
          </div>
        ))}
      </div>
    </div>
  );
};

export default Month;
