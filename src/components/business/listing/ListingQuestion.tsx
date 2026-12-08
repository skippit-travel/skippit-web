import Typography from 'components/general/typography/Typography';
import styles from 'components/business/listing/ListingQuestion.module.scss';

type Props = {
  title: string,
  description?: string,
};

const ListingQuestion = ({ title, description }: Props) => (
  <>
    <Typography variant="h6" className={styles.title}>{title}</Typography>
    { description && <Typography variant="body2" component="span" className={styles.description}>{description}</Typography> }
  </>
);

export default ListingQuestion;
