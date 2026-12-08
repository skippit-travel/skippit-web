import { MouseEvent } from 'react';
import DeleteIcon from '@mui/icons-material/Delete';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';
import styles from 'components/settings/payout/payout-option.module.scss';

type Props = {
  bankName: string;
  onDelete: (e: MouseEvent<HTMLButtonElement>) => void;
};

const PayoutOption = ({ bankName, onDelete }: Props) => (
  <div className={styles.container}>
    <Typography variant="h5">{bankName}</Typography>
    <Button onClick={onDelete} className={styles.delete}>
      <DeleteIcon />
    </Button>
  </div>
);

export default PayoutOption;
