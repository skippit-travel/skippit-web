import { DeleteIcon } from 'components/general/icons';
import Button from 'components/general/button/Button';
import Typography from 'components/general/typography/Typography';
import styles from 'components/settings/companies/Company.module.css';

type Props = {
  label: string;
  onDelete: () => void;
};

const Company = ({ label, onDelete }: Props) => (
  <div className={styles.container}>
    <Typography variant="h5">{label}</Typography>
    <Button onClick={onDelete} className={styles.delete}>
      <DeleteIcon />
    </Button>
  </div>
);

export default Company;
