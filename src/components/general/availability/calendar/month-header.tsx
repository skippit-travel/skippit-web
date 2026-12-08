import useMediaQuery from '@mui/material/useMediaQuery';
import { addDays, format, startOfWeek } from 'utils/date';
import styles from 'components/general/availability/calendar/month-header.module.scss';

const MonthHeader = () => {
  const isMobile = useMediaQuery('(max-width: 991px)');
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
