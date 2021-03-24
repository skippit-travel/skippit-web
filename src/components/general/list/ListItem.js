import PropTypes from 'prop-types';
import Link from 'components/general/link/Link';
import styled from 'styled-components';

const ListItemSC = styled.li`
  .item {
    display: flex;
    padding: ${props => props.theme.space.xxsmall} ${props => props.theme.space.small} ${props => props.theme.space.xxsmall};
    background: white;
    font-size: ${props => props.theme.font.size.small};
    border-bottom: 1px solid #E4EAF3;
    position: relative;
    &:hover {
      background: #f6f9f9;
    }
  }
  .link {
    text-decoration: none;
    cursor: pointer;
  }
`;

const ListItem = ({ href, children }) => (
  <ListItemSC>
    { href && <Link href={href} className="item link">{children}</Link> }
    { !href && <div className="item">{children}</div> }
  </ListItemSC>
);

ListItem.propTypes = {
  href: PropTypes.string,
  children: PropTypes.node.isRequired,
};

ListItem.defaultProps = {
  href: undefined,
};

export default ListItem;
