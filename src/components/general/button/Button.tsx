import MuiButton, { ButtonProps } from '@mui/material/Button';
import styles from 'components/general/button/Button.module.scss';

const Button = ({
  ref,
  type = 'button',
  variant = 'text',
  startIcon,
  fullWidth,
  href,
  onClick = () => {},
  size,
  color = 'inherit',
  style = {},
  className = '',
  children,
  ...props
}: ButtonProps) => {
  const colorClass = color === 'primary' ? styles.primary : '';
  const fullWidthClass = fullWidth ? styles.fullWidth : '';
  return (
    <MuiButton
      ref={ref}
      variant={variant}
      type={type}
      color={color}
      style={style}
      href={href}
      onClick={onClick}
      className={`${styles.button} ${colorClass} ${fullWidthClass} ${className}`}
      {...props}
    >
      {children}
    </MuiButton>
  );
};

export default Button;
