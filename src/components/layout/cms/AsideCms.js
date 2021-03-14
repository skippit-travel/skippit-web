import PropTypes from 'prop-types';
import { mediaQueries } from 'utils';
import NavLink from 'components/general/link/NavLink';
import styled from 'styled-components';

const AsideCmsSC = styled.aside`
  ${mediaQueries.desktop`padding:20px 0px;`}
  ${mediaQueries.xldesktop`padding:20px 0px;`}
`;
const MenuItemSC = styled.li`
  padding:2px 0;
  &:not(:last-child) {
    border-bottom: 1px solid #efefef;
  }
`;
const NavLinkSC = styled(NavLink)`
  display:block;
  ${mediaQueries.desktop`padding:15px 15px;`}
  ${mediaQueries.xldesktop`padding:20px 25px;`}
  :hover {
    background: #f9f9f9;
  }
  &.active {
    border-right: 6px solid lightblue;
  }
`;

const AsideCms = ({ className }) => (
  <AsideCmsSC className={className}>
    <ul>
      <MenuItemSC><NavLinkSC activeClassName="active" href="/cms/areas">Areas</NavLinkSC></MenuItemSC>
      <MenuItemSC><NavLinkSC activeClassName="active" href="/cms/area-groups">Area Groups</NavLinkSC></MenuItemSC>
      <MenuItemSC><NavLinkSC activeClassName="active" href="/cms/licences">Licences</NavLinkSC></MenuItemSC>
      <MenuItemSC><NavLinkSC activeClassName="active" href="/cms/users">Users</NavLinkSC></MenuItemSC>
    </ul>
  </AsideCmsSC>
);

AsideCms.propTypes = {
  className: PropTypes.string,
};
AsideCms.defaultProps = {
  className: '',
};

export default AsideCms;
