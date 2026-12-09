import { addDays, format, startOfWeek } from 'utils/date';

const MonthHeader = () => {
  const weekStart = startOfWeek(new Date());
  const days = Array.from({ length: 7 }, (_, index) => addDays(weekStart, index));
  return (
    <div className="grid grid-cols-7 border-b border-line">
      {days.map(day => (
        <div key={day.getTime()} className="py-2 text-center text-xs font-semibold text-muted uppercase">
          <span className="lg:hidden">{format(day, 'EEEEEE')}</span>
          <span className="hidden lg:inline">{format(day, 'EEEE')}</span>
        </div>
      ))}
    </div>
  );
};

export default MonthHeader;
