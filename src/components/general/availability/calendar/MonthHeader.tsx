import { addDays, format, startOfWeek } from 'utils/date';
import styles from 'components/general/availability/calendar/MonthHeader.module.scss';

type Props = {
  isMobile?: boolean;
};

const MonthHeader = ({ isMobile }: Props) => {
  const currentMonth = new Date();
  const startDate = startOfWeek(currentMonth);
  const dateFormat = isMobile ? 'EEEEEE' : 'EEEE';

  const titles = [];
  for (let i = 0; i < 7; i++) {
    titles.push({ key: i, label: format(addDays(startDate, i), dateFormat) });
  }

  return (
    <div className={styles.title}>
      {titles.map(day => (
        <div key={day.key} className={styles.day}>
          {day.label}
        </div>
      ))}
    </div>
  );
};

export default MonthHeader;
