import PropTypes from 'prop-types';
import Button from '@material-ui/core/Button';
import SearchIcon from '@material-ui/icons/Search';

const SearchButton = ({ type, variant, onClick, className, children, size }) => (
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

SearchButton.defaultProps = {
  type: 'button',
  size: 'medium',
  variant: 'contained',
  onClick: () => {},
  className: '',
};

export default SearchButton;
