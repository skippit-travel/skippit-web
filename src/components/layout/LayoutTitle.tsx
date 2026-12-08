import Typography from 'components/general/typography/Typography';
import styles from 'components/layout/LayoutTitle.module.scss';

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
