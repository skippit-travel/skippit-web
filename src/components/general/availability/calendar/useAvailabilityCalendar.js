import { useRef, useState, useEffect, useCallback } from 'react';
import useI18n from 'i18n/useI18n';
import {
  isBefore,
  equalDateNoTime,
  addMonths,
  isWithinInterval,
  isWithinIntervalClosed,
  startOfMonth,
  endOfMonth
} from 'utils/date';
import showConfirmationModal from 'components/layout/modal/showConfirmationModal';

export default function useAvailabilityCalendar(onSubmit, onClear) {
  const { t } = useI18n();

  //
  // State
  //
  const [currentMonth, setCurrentMonth] = useState(new Date());
  const [startDate, setStartDate] = useState(null);
  const [endDate, setEndDate] = useState(null);
  const [hoverDate, setHoverDate] = useState(null);
  const [isCostOpen, setIsCostOpen] = useState(false);

  //
  // Util functions
  //
  const isInRange = useCallback(date => {
    if (!startDate || !hoverDate) return false;
    if (isBefore(startDate, hoverDate)) return isWithinInterval(date, { start: startDate, end: hoverDate });
    else return isWithinInterval(date, { start: hoverDate, end: startDate });
  }, [startDate, hoverDate]);

  const isSelected = useCallback(date => {
    if (startDate && endDate) return isWithinIntervalClosed(date, { start: startDate, end: endDate });
    else if (startDate) return equalDateNoTime(date, startDate);
    else if (endDate) return equalDateNoTime(date, endDate);
    else return false;
  }, [startDate, endDate]);

  //
  // Handler functions
  //
  const handleDateHover = useCallback(date => setHoverDate(date), []);

  const handleSelectMonth = useCallback(() => {
    setStartDate(equalDateNoTime(new Date(), currentMonth)
      ? currentMonth
      : startOfMonth(currentMonth)
    );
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

  const handleCostSubmit = useCallback((cost, discount) => {
    setStartDate(null);
    setEndDate(null);
    setHoverDate(null);
    setIsCostOpen(false);
    onSubmit(startDate, endDate, cost, discount);
  }, [startDate, endDate, onSubmit]);

  //
  // Handle hover mode
  //
  const hoverRef = useRef(null);
  const [isHoverMode, setIsHoverMode] = useState(false);
  useEffect(() => {
    function onClickOutside(e) {
      if (hoverRef?.current?.contains(e.target)) return;
      setHoverDate(null);
      setStartDate(null);
      setIsHoverMode(false);
    }
    function onEscape(e) {
      if (e.key === 'Escape') {
        setHoverDate(null);
        setStartDate(null);
        setIsHoverMode(false);
      }
    }
    if (isHoverMode) {
      document.addEventListener('mousedown', onClickOutside);
      document.addEventListener('keydown', onEscape);
    }
    return () => document.removeEventListener('mousedown', onClickOutside);
  }, [isHoverMode]);

  //
  // Handle date click
  //
  const onDateClick = useCallback(date => {
    if (startDate && !endDate) {
      if (date > startDate) {
        setEndDate(date);
      }
      else {
        setEndDate(startDate);
        setStartDate(date);
      }
      setIsCostOpen(true);
      setIsHoverMode(false);
    }
    else {
      setStartDate(date);
      setEndDate(null);
      setIsHoverMode(true);
    }
  }, [startDate, endDate, setIsHoverMode]);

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