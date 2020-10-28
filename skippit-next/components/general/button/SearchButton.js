import React from 'react';
import PropTypes from 'prop-types';
import Button from '@material-ui/core/Button';
import SearchIcon from '@material-ui/icons/Search';

const SearchButton = ({ type, className, onClick, children }) => (
  <Button
    type={type}
    className={className}
    onClick={onClick}
  >
    <SearchIcon />
    {children}
  </Button>
);

SearchButton.propTypes = {
  type: PropTypes.string,
  className: PropTypes.string,
  onClick: PropTypes.func,
  children: PropTypes.element.isRequired,
};

export default SearchButton;
