import Typography from '@mui/material/Typography';
import styles from 'components/layout/layout-title.module.scss';

type Props = {
  title: string;
};

const LayoutTitle = ({ title }: Props) => {
  return (
    <div className={styles.container}>
      <Typography variant="h2" className={styles.title}>
        {title}
      </Typography>
    </div>
  );
};

export default LayoutTitle;
