import useI18n from 'i18n/use-i18n';
import { Ref } from 'react';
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
import MonthHeader from 'components/general/availability/calendar/month-header';

const DATE_FORMAT = 'd';

type Props = {
  contentRef: Ref<HTMLDivElement>;
  month?: number | Date;
  hoverDate: Date | null;
  startDate: Date | null;
  endDate: Date | null;
  availabilityDates: {
    date: Date;
    amount: number;
    discount?: number;
    amountFinal: number;
  }[];
  isHoverMode: boolean;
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

function getWeeks(month: number | Date | undefined) {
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
    const weekDays: WeekDayDef[] = [];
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
}

const Month = ({
  contentRef,
  month,
  hoverDate,
  startDate,
  endDate,
  availabilityDates,
  isHoverMode,
  isInRange,
  isSelected,
  onDateClick,
  handleDateHover,
}: Props) => {
  const { t, formatCurrency } = useI18n();
  const weeks = getWeeks(month);
  const formatAmount = (amount: number) => formatCurrency(amount, { trailingZeroDisplay: 'stripIfInteger' });

  function getCellClass(day: WeekDayDef) {
    if (day.isEmpty) return 'bg-tint/40';
    if (equalDateNoTime(day.date, startDate) || equalDateNoTime(day.date, endDate)) return 'bg-primary text-white';
    if (isSelected(day.date) || isInRange(day.date)) return 'bg-tint-strong text-ink';
    if (day.isDisabled) return 'text-muted/50';
    if (equalDateNoTime(day.date, hoverDate)) return 'bg-tint text-ink';
    return 'text-ink hover:bg-tint';
  }

  return (
    <div className="overflow-hidden rounded-panel border border-line font-sans">
      <MonthHeader />
      <div ref={contentRef}>
        {weeks.map(week => (
          <div key={week.date.getTime()} className="grid grid-cols-7 border-b border-line last:border-b-0">
            {week.days.map(day => {
              const availability = availabilityDates.find(av => equalDateNoTime(av.date, day.date));
              const isActive = !day.isEmpty && !day.isDisabled;
              return (
                <button
                  type="button"
                  key={day.date.getTime()}
                  disabled={!isActive}
                  onClick={() => onDateClick(day.date)}
                  onMouseEnter={isHoverMode ? () => handleDateHover(isActive ? day.date : null) : undefined}
                  onMouseLeave={isHoverMode ? () => handleDateHover(null) : undefined}
                  className={`flex min-h-16 flex-col items-start gap-1 border-0 border-r border-line p-1.5 text-left font-sans last:border-r-0 enabled:cursor-pointer sm:min-h-24 sm:p-2.5 ${getCellClass(day)}`}
                >
                  {!day.isEmpty && (
                    <>
                      <span className="text-sm font-semibold">{day.label}</span>
                      {!!availability?.amountFinal && (
                        <span className="mt-auto flex flex-col text-[11px] leading-tight sm:text-sm">
                          {!!availability.discount && (
                            <span className="hidden opacity-70 sm:block">
                              <span className="line-through">{formatAmount(availability.amount)}</span> −{availability.discount}%
                            </span>
                          )}
                          <span className="font-semibold">
                            <span className="sr-only">{t('Month.final')}</span>
                            {formatAmount(availability.amountFinal)}
                          </span>
                        </span>
                      )}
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
