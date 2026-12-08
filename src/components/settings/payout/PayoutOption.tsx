import { MouseEvent } from 'react';
import DeleteIcon from '@mui/icons-material/Delete';
import Button from 'components/general/button/Button';
import Typography from 'components/general/typography/Typography';
import styles from 'components/settings/payout/PayoutOption.module.scss';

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
