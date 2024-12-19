import StarRateIcon from '@mui/icons-material/StarRate';
import Typography from 'components/general/typography/Typography';
import styles from 'components/general/Rating.module.css';

type Props = {
  score: number,
  totalReviews: number,
};

const Rating = ({ score, totalReviews }: Props) => (
  <div className={styles.rating}>
    <StarRateIcon className={styles.ratingIcon} />
    <Typography variant="body2" component="span" className={styles.ratingScore}>{score}</Typography>
    <Typography variant="body2" component="span" className={styles.ratingTotalReviews}>{`(${totalReviews})`}</Typography>
  </div>
);

export default Rating;
