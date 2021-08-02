import PropTypes from 'prop-types';
import Button from 'components/general/button/Button';
import styled from 'styled-components';

const ButtonLinkSC = styled(Button)`
  margin: 0;
  padding: 0;
  background: none;
  border: none;
  outline: 0;
  &:hover {
    background: none;
  }
`;

const ButtonLink = ({ type, onClick, className, children }) => (
  <ButtonLinkSC
    type={type}
    onClick={onClick}
    className={className}
  >
    {children}
  </ButtonLinkSC>
);

ButtonLink.propTypes = {
  type: PropTypes.oneOf(['button', 'submit', 'reset']),
  onClick: PropTypes.func,
  className: PropTypes.string,
  children: PropTypes.node.isRequired,
};

ButtonLink.defaultProps = {
  type: 'button',
  onClick: () => {},
  className: '',
};

export default ButtonLink;
