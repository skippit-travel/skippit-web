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

const ButtonLink = ({ type, onClick, children }) => (
  <ButtonLinkSC
    type={type}
    onClick={onClick}
  >
    {children}
  </ButtonLinkSC>
);

ButtonLink.propTypes = {
  type: PropTypes.oneOf(['button', 'submit', 'reset']),
  onClick: PropTypes.func,
  children: PropTypes.node.isRequired,
};

ButtonLink.defaultProps = {
  type: 'button',
  onClick: () => {},
};

export default ButtonLink;
