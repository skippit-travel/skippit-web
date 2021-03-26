import PropTypes from 'prop-types';
import Link from 'components/general/link/Link';
import styled from 'styled-components';

const LinkSC = styled(Link)`
  flex: 1;
  display: flex;
  padding: ${props => props.theme.space.xsmall} 0;
  text-decoration: none;
  cursor: pointer;
`;

const ListItemLink = ({ href, children }) => (
  <>
    { href && <LinkSC href={href} className="item link">{children}</LinkSC> }
    { !href && <div className="item">{children}</div> }
  </>
);

ListItemLink.propTypes = {
  href: PropTypes.string,
  children: PropTypes.node.isRequired,
};

ListItemLink.defaultProps = {
  href: undefined,
};

export default ListItemLink;
