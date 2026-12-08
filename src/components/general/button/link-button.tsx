import { ButtonProps } from '@mui/material/Button';
import Button from '@mui/material/Button';
import styles from 'components/general/button/link-button.module.scss';

const LinkButton = ({ type = 'button', onClick, className = '', children }: ButtonProps) => (
  <Button type={type} onClick={onClick} className={`${styles.container} ${className}`} disableRipple>
    {children}
  </Button>
);

export default LinkButton;
