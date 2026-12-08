import DeleteIcon from '@mui/icons-material/Delete';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';
import styles from 'components/settings/companies/company.module.scss';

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
