import PropTypes from 'prop-types';
import styled from 'styled-components';

const CardSC = styled.div`
  padding: ${props => props.theme.space.xsmall};
  background: #fff;
  border-radius: max(0px,min(8px,((100vw - 4px) - 100%) * 9999)) / 8px;
  box-shadow: 0 1px 3px 0 rgba(0,0,0,0.2);
`;

const Card = ({ children, className }) => (
  <CardSC className={className}>
    {children}
  </CardSC>
);

Card.propTypes = {
  children: PropTypes.node.isRequired,
  className: PropTypes.string,
};
Card.defaultProps = {
  className: '',
};

export default Card;
