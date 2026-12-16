import useI18n from 'i18n/use-i18n';
import { parseDateOnly } from 'utils/date';

const BookingDay = ({ day }: { day: string }) => {
  const { formatDate } = useI18n();
  const date = parseDateOnly(day);
  return (
    <time dateTime={day} className="flex size-14 shrink-0 flex-col items-center justify-center rounded-panel border border-line text-ink">
      <span className="text-xs font-extrabold tracking-wide text-primary uppercase">{formatDate(date, 'MMM')}</span>
      <span className="font-display text-xl font-bold">{formatDate(date, 'd')}</span>
    </time>
  );
};

export default BookingDay;
