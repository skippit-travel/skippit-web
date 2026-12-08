import useI18n from 'i18n/useI18n';
import Button from 'components/general/button';
import { format, addMonths } from 'utils/date';
import ScreenSize from 'utils/media-queries';
import useWindowSize from 'hooks/general/useWindowSize';
import Month from 'components/general/availability/calendar/Month';
import CostModal from 'components/general/availability/calendar/CostModal';
import NavigateBeforeIcon from '@mui/icons-material/NavigateBefore';
import NavigateNextIcon from '@mui/icons-material/NavigateNext';
import useAvailabilityCalendar from 'components/general/availability/calendar/useAvailabilityCalendar';
import styles from 'components/general/availability/calendar/AvailabilityCalendar.module.scss';

type Props = {
  data: {
    date: Date;
    amount: number;
    discount: number;
    amountFinal: number;
  }[];
  onSubmit: (values: any) => void;
  onClear: () => void;
};

const AvailabilityCalendar = ({ data, onSubmit, onClear }: Props) => {
  const { t } = useI18n();
  const { screen } = useWindowSize();
  const isMobile = !!screen?.check(ScreenSize.mobileSmall, ScreenSize.mobile, ScreenSize.tablet);
  const isMobileClass = isMobile ? styles.isMobile : '';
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
    <div>
      <header className={`${styles.header} ${isMobileClass}`}>
        <div className={`${styles.navigation} ${isMobileClass}`}>
          <button onClick={() => setCurrentMonth(state => addMonths(state, -1))} className={styles.navigationButton}>
            <NavigateBeforeIcon />
          </button>
          <span className={styles.navigationMonth}>{format(currentMonth, 'MMMM yyyy')}</span>
          <button onClick={() => setCurrentMonth(state => addMonths(state, 1))} className={styles.navigationButton}>
            <NavigateNextIcon />
          </button>
          <Button onClick={() => setCurrentMonth(new Date())}>{t('AvailabilityCalendar.today')}</Button>
        </div>
        <div className={`${styles.actions} ${isMobileClass}`}>
          <Button onClick={handleSelectMonth}>{t('AvailabilityCalendar.select.month')}</Button>
          <Button onClick={handleSelectSeason}>{t('AvailabilityCalendar.select.season')}</Button>
          <Button color="error" onClick={handleClearCalendar}>
            {t('AvailabilityCalendar.clear')}
          </Button>
        </div>
      </header>
      <div className={styles.monthContainer}>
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
      </div>
      <CostModal isOpen={isCostOpen} isMobile={isMobile} handleClose={handleCostClose} handleSubmit={handleCostSubmit} />
    </div>
  );
};

export default AvailabilityCalendar;
