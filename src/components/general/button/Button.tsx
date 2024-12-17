import { Ref, ReactNode } from 'react';
import styled from 'styled-components';
import { OverridableStringUnion } from '@mui/types';
import MuiButton, { ButtonPropsColorOverrides } from '@mui/material/Button';

type Props = {
  ref?: Ref<HTMLButtonElement>,
  type?: 'button' | 'submit' | 'reset',
  variant?: 'contained' | 'outlined' | 'text',
  startIcon?: ReactNode,
  fullWidth?: boolean,
  href?: string,
  onClick?: () => void,
  size?: 'small' | 'medium' | 'large',
  color?: OverridableStringUnion<'inherit' | 'primary' | 'secondary' | 'success' | 'error' | 'info' | 'warning', ButtonPropsColorOverrides>,
  style?: object,
  className?: string,
  children?: ReactNode,
};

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
}: Props) => (
  <MuiButton
    ref={ref}
    variant={variant}
    type={type}
    color={color}
    style={style}
    className={`button ${className}`}
    href={href}
    onClick={onClick}
    {...props}
  >
    {children}
  </MuiButton>
);

const StyledButton = styled(Button)`
  && {
    background-color: ${props => props.color === 'primary' && props.theme.palette.primary.main};
    width: ${props => props.fullWidth && '100%'};
    text-transform: none;
  }
`;

export default StyledButton;
