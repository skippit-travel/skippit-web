import SearchIcon from '@mui/icons-material/Search';
import Button, { ButtonProps } from '@mui/material/Button';

const SearchButton = ({ type = 'button', variant = 'contained', size = 'medium', onClick, children, className = '' }: ButtonProps) => (
  <Button type={type} size={size} variant={variant} onClick={onClick} className={className}>
    <SearchIcon />
    {children}
  </Button>
);

export default SearchButton;
