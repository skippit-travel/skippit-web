import Typography from '@mui/material/Typography';
import styles from 'components/business/profile/crew-listing-company-preview-item.module.scss';

type Props = {
  label: string;
  value: string;
};

const CrewListingCompanyPreviewItem = ({ label, value }: Props) => (
  <div className={styles.container}>
    <Typography variant="h6">{label}:</Typography>
    <Typography variant="body2" component="span" className={styles.value}>{value}</Typography>
  </div>
);

export default CrewListingCompanyPreviewItem;
