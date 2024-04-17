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
  ${({ $hasMenu, theme }) => $hasMenu && `
    padding: ${theme.space.xxsmall} 41px ${theme.space.xxsmall} ${theme.space.small};
  `}
`;

const ListHeader = ({ hasMenu, children }) => (
  <li>
    <ListHeaderSC $hasMenu={hasMenu}>
      {children}
    </ListHeaderSC>
  </li>
);

ListHeader.propTypes = {
  hasMenu: PropTypes.bool,
  children: PropTypes.node.isRequired,
};

ListHeader.defaultProps = {
  hasMenu: false,
};

export default ListHeader;
