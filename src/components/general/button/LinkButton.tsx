import { ButtonProps } from '@mui/material/Button';
import Button from 'components/general/button/Button';
import styles from 'components/general/button/LinkButton.module.css';

const LinkButton = ({ type = 'button', onClick, className = '', children }: ButtonProps) => (
  <Button type={type} onClick={onClick} className={`${styles.container} ${className}`} disableRipple>
    {children}
  </Button>
);

export default LinkButton;
