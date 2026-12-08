import { ReactNode } from 'react';
import Typography from 'components/general/typography/Typography';
import styles from 'components/public/book/overview/BookSkipperSection.module.scss';

type Props = {
  title: string;
  children: ReactNode;
};

const BookSkipperSection = ({ title, children }: Props) => {
  return (
    <div className={styles.container}>
      <Typography className={styles.title}>{title}</Typography>
      <div className={styles.content}>
        {children}
      </div>
    </div>
  );
};

export default BookSkipperSection;
