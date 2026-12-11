import useI18n from 'i18n/use-i18n';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { addMonths } from 'utils/date';
import Month from 'components/general/availability/calendar/month';
import CostModal from 'components/general/availability/calendar/cost-modal';
import useAvailabilityCalendar from 'hooks/availability/use-availability-calendar';
import { secondaryButtonClass } from 'components/general/button/button-class';

type Props = {
  data: {
    date: Date;
    amount: number;
    discount?: number;
    amountFinal: number;
  }[];
  onSubmit: Parameters<typeof useAvailabilityCalendar>[0];
  onClear: () => void;
};

const navButtonClass =
  'flex size-10 cursor-pointer items-center justify-center rounded-full border border-line bg-white text-ink hover:bg-tint';

const AvailabilityCalendar = ({ data, onSubmit, onClear }: Props) => {
  const { t, formatDate } = useI18n();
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
    onDateClick,
  } = useAvailabilityCalendar(onSubmit, onClear);

  return (
    <div className="flex flex-col gap-5 font-sans">
      <p className="m-0 text-[15px] text-muted">{t('AvailabilityCalendar.hint')}</p>
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-2">
          <button type="button" aria-label={t('AvailabilityCalendar.previous')} onClick={() => setCurrentMonth(state => addMonths(state, -1))} className={navButtonClass}>
            <ChevronLeft className="size-4" aria-hidden />
          </button>
          <button type="button" aria-label={t('AvailabilityCalendar.next')} onClick={() => setCurrentMonth(state => addMonths(state, 1))} className={navButtonClass}>
            <ChevronRight className="size-4" aria-hidden />
          </button>
          <h2 className="m-0 ml-2 min-w-40 font-display text-xl font-semibold tracking-tight text-ink">{formatDate(currentMonth, 'LLLL yyyy')}</h2>
          <button
            type="button"
            onClick={() => setCurrentMonth(new Date())}
            className="cursor-pointer border-0 bg-transparent p-0 font-sans text-[15px] font-semibold text-primary hover:underline"
          >
            {t('AvailabilityCalendar.today')}
          </button>
        </div>
        <div className="flex flex-wrap gap-2">
          <button type="button" onClick={handleSelectMonth} className={secondaryButtonClass}>{t('AvailabilityCalendar.select.month')}</button>
          <button type="button" onClick={handleSelectSeason} className={secondaryButtonClass}>{t('AvailabilityCalendar.select.season')}</button>
          <button type="button" onClick={handleClearCalendar} className="inline-flex h-11 cursor-pointer items-center rounded-control border border-line bg-white px-5 font-sans text-[15px] font-semibold text-danger hover:bg-danger-tint">
            {t('AvailabilityCalendar.clear')}
          </button>
        </div>
      </div>
      <Month
        contentRef={hoverRef}
        month={currentMonth}
        hoverDate={hoverDate}
        startDate={startDate}
        endDate={endDate}
        availabilityDates={data}
        isHoverMode={isHoverMode}
        isInRange={isInRange}
        isSelected={isSelected}
        onDateClick={onDateClick}
        handleDateHover={handleDateHover}
      />
      <CostModal isOpen={isCostOpen} handleClose={handleCostClose} handleSubmit={handleCostSubmit} />
    </div>
  );
};

export default AvailabilityCalendar;
