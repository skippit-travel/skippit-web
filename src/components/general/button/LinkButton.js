import PropTypes from 'prop-types';
import Button from 'components/general/button/Button';
import styled from 'styled-components';

const LinkButtonSC = styled(Button)`
  margin: 0;
  padding: 0;
  background: none;
  border: none;
  outline: 0;
  &:hover {
    background: none;
  }
`;

const LinkButton = ({ type, onClick, className, children }) => (
  <LinkButtonSC
    type={type}
    onClick={onClick}
    className={className}
  >
    {children}
  </LinkButtonSC>
);

LinkButton.propTypes = {
  type: PropTypes.oneOf(['button', 'submit', 'reset']),
  onClick: PropTypes.func,
  className: PropTypes.string,
  children: PropTypes.node.isRequired,
};

LinkButton.defaultProps = {
  type: 'button',
  onClick: () => {},
  className: '',
};

export default LinkButton;
