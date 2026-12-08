import useI18n from 'i18n/useI18n';
import showConfirmationModal from 'components/layout/modal/showConfirmationModal';
import { useRef, useState, useEffect, useCallback, Ref, Dispatch, SetStateAction } from 'react';
import { isBefore, equalDateNoTime, addMonths, isWithinInterval, isWithinIntervalClosed, startOfMonth, endOfMonth } from 'utils/date';

type SubmitHandlerProps = (startDate: Date, endDate: Date, cost: number, discount: number) => void;

type ReturnProps = {
  hoverRef: Ref<any>;
  currentMonth: Date;
  startDate: Date | null;
  endDate: Date | null;
  hoverDate: Date | null;
  isCostOpen: boolean;
  setCurrentMonth: Dispatch<SetStateAction<Date>>;

  isHoverMode: boolean;
  isInRange: (date: Date) => boolean;
  isSelected: (date: Date) => boolean;

  handleDateHover: (date: null | Date) => void;
  handleSelectMonth: () => void;
  handleSelectSeason: () => void;
  handleClearCalendar: () => void;
  handleCostClose: () => void;
  handleCostSubmit: (cost: number, discount: number) => void;

  onDateClick: (date: Date) => void;
};

export default function useAvailabilityCalendar(onSubmit: SubmitHandlerProps, onClear: () => void): ReturnProps {
  const { t } = useI18n();

  //
  // State
  //
  const [currentMonth, setCurrentMonth] = useState<Date>(new Date());
  const [startDate, setStartDate] = useState<null | Date>(null);
  const [endDate, setEndDate] = useState<null | Date>(null);
  const [hoverDate, setHoverDate] = useState<null | Date>(null);
  const [isCostOpen, setIsCostOpen] = useState<boolean>(false);

  //
  // Util functions
  //
  const isInRange = useCallback(
    (date: Date) => {
      if (!startDate || !hoverDate) return false;
      if (isBefore(startDate, hoverDate)) return isWithinInterval(date, { start: startDate, end: hoverDate });
      else return isWithinInterval(date, { start: hoverDate, end: startDate });
    },
    [startDate, hoverDate]
  );

  const isSelected = useCallback(
    (date: Date) => {
      if (startDate && endDate) return isWithinIntervalClosed(date, { start: startDate, end: endDate });
      else if (startDate) return equalDateNoTime(date, startDate);
      else if (endDate) return equalDateNoTime(date, endDate);
      else return false;
    },
    [startDate, endDate]
  );

  //
  // Handler functions
  //
  const handleDateHover = useCallback((date: Date | null) => setHoverDate(date), []);

  const handleSelectMonth = useCallback(() => {
    setStartDate(equalDateNoTime(new Date(), currentMonth) ? currentMonth : startOfMonth(currentMonth));
    setEndDate(endOfMonth(currentMonth));
    setIsCostOpen(true);
  }, [currentMonth]);

  const handleSelectSeason = useCallback(() => {
    setStartDate(new Date());
    setEndDate(addMonths(currentMonth, 12));
    setIsCostOpen(true);
  }, [currentMonth]);

  const handleClearCalendar = useCallback(() => {
    showConfirmationModal({
      message: t('AvailabilityCalendar.confirm.message'),
      confirmLabel: t('ConfirmModal.confirm'),
      cancelLabel: t('ConfirmModal.cancel'),
    })
      .then(() => onClear())
      .catch(() => {});
  }, [onClear, t]);

  const handleCostClose = useCallback(() => {
    setStartDate(null);
    setEndDate(null);
    setHoverDate(null);
    setIsCostOpen(false);
  }, []);

  const handleCostSubmit = useCallback(
    (cost: number, discount: number) => {
      if (!startDate || !endDate) return;
      setStartDate(null);
      setEndDate(null);
      setHoverDate(null);
      setIsCostOpen(false);
      onSubmit(startDate, endDate, cost, discount);
    },
    [startDate, endDate, onSubmit]
  );

  //
  // Handle hover mode
  //
  const hoverRef = useRef<HTMLElement | null>(null);
  const [isHoverMode, setIsHoverMode] = useState(false);
  useEffect(() => {
    function onClickOutside(e: MouseEvent) {
      if (hoverRef?.current?.contains(e.target as Node)) return;
      setHoverDate(null);
      setStartDate(null);
      setIsHoverMode(false);
    }
    function onEscape(e: KeyboardEvent) {
      if (e.key === 'Escape') {
        setHoverDate(null);
        setStartDate(null);
        setIsHoverMode(false);
      }
    }
    if (!isHoverMode) return;
    document.addEventListener('mousedown', onClickOutside);
    document.addEventListener('keydown', onEscape);
    return () => {
      document.removeEventListener('mousedown', onClickOutside);
      document.removeEventListener('keydown', onEscape);
    };
  }, [isHoverMode]);

  //
  // Handle date click
  //
  const onDateClick = useCallback(
    (date: Date) => {
      if (startDate && !endDate) {
        if (date > startDate) {
          setEndDate(date);
        } else {
          setEndDate(startDate);
          setStartDate(date);
        }
        setIsCostOpen(true);
        setIsHoverMode(false);
      } else {
        setStartDate(date);
        setEndDate(null);
        setIsHoverMode(true);
      }
    },
    [startDate, endDate, setIsHoverMode]
  );

  return {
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
  };
}
