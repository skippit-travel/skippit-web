import PropTypes from 'prop-types';
import styled from 'styled-components';

const DividerSC = styled.div`
  border-top: 1px solid ${props => props.theme.border.color.primary};
`;

const Divider = ({ className }) => (
  <DividerSC className={className} />
);

Divider.propTypes = {
  className: PropTypes.string,
};

export default Divider;