import PropTypes from 'prop-types';
import styled from 'styled-components';

const ListHeaderSC = styled.div`
  display: flex;
  padding: ${props => props.theme.space.xxsmall} ${props => props.theme.space.small} ${props => props.theme.space.xxsmall};
  background: white;
  border-bottom: 2px solid #E4EAF3;
  color: #333;
  font-size: ${props => props.theme.font.size.medium};
  font-weight: 600;
  &.has-menu {
    padding: ${props => props.theme.space.xxsmall} 34px ${props => props.theme.space.xxsmall} ${props => props.theme.space.small};
  }
`;

const ListHeader = ({ children }) => (
  <li>
    <ListHeaderSC>
      {children}
    </ListHeaderSC>
  </li>
);

ListHeader.propTypes = {
  children: PropTypes.node.isRequired,
};

export default ListHeader;
