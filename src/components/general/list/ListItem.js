import PropTypes from 'prop-types';
import styled from 'styled-components';

const ListItemSC = styled.li`
  display: flex;
  align-items: center;
  padding: 0 ${props => props.theme.space.small};
  background: white;
  font-size: ${props => props.theme.font.size.small};
  border-bottom: 1px solid #E4EAF3;
  position: relative;
  &:hover {
    background: #f6f9f9;
  }
  ${({ hasMenu, theme }) => hasMenu && `
    padding: 0 ${theme.space.xxxsmall} 0 ${theme.space.small};
  `}
`;

const ListItem = ({ hasMenu, children }) => (
  <ListItemSC hasMenu={hasMenu}>
    {children}
  </ListItemSC>
);

ListItem.propTypes = {
  hasMenu: PropTypes.bool,
  children: PropTypes.node.isRequired,
};

ListItem.defaultProps = {
  hasMenu: false,
};

export default ListItem;
