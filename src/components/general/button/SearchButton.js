import PropTypes from 'prop-types';
import Button from '@mui/material/Button';
import SearchIcon from '@mui/icons-material/Search';

const SearchButton = ({ type = "button", variant = "contained", size = "medium", onClick, children, className = '' }) => (
  <Button
    type={type}
    size={size}
    variant={variant}
    onClick={onClick}
    className={className}
  >
    <SearchIcon />
    {children}
  </Button>
);

SearchButton.propTypes = {
  type: PropTypes.string,
  size: PropTypes.oneOf(['small', 'medium', 'large']),
  variant: PropTypes.oneOf(['contained', 'outlined', 'text']),
  onClick: PropTypes.func,
  className: PropTypes.string,
  children: PropTypes.oneOfType([PropTypes.element, PropTypes.string]).isRequired,
};

export default SearchButton;
