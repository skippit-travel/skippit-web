import PropTypes from 'prop-types';
import ROUTES from 'utils/vars/routes';
import NavLink from 'components/general/link/NavLink';
import styled from 'styled-components';

const AsideCmsSC = styled.aside`
  overflow-y: auto;
  ${({ theme }) => theme.media.laptop`padding:20px 0px;`}
  ${({ theme }) => theme.media.desktopLarge`padding:20px 0px;`}
`;
const MenuItemSC = styled.li`
  padding:2px 0;
  &:not(:last-child) {
    border-bottom: 1px solid #efefef;
  }
`;
const NavLinkSC = styled(NavLink)`
  display:block;
  ${({ theme }) => theme.media.laptop`padding:15px 15px;`}
  ${({ theme }) => theme.media.desktopLarge`padding:20px 25px;`}
  :hover {
    background: #f9f9f9;
  }
  &.active {
    border-right: 6px solid lightblue;
  }
`;

const AsideCms = ({ className = '' }) => (
  <AsideCmsSC className={className}>
    <ul>
      <MenuItemSC><NavLinkSC activeClassName="active" href={ROUTES.CMS_LANGUAGES}>Languages</NavLinkSC></MenuItemSC>
      <MenuItemSC><NavLinkSC activeClassName="active" href={ROUTES.CMS_COUNTRIES}>Countries</NavLinkSC></MenuItemSC>
      <MenuItemSC><NavLinkSC activeClassName="active" href={ROUTES.CMS_REGIONS}>Regions</NavLinkSC></MenuItemSC>
      <MenuItemSC><NavLinkSC activeClassName="active" href={ROUTES.CMS_LOCATIONS}>Locations</NavLinkSC></MenuItemSC>
      <MenuItemSC><NavLinkSC activeClassName="active" href={ROUTES.CMS_AREAS}>Areas</NavLinkSC></MenuItemSC>
      <MenuItemSC><NavLinkSC activeClassName="active" href={ROUTES.CMS_AREA_GROUPS}>Area Groups</NavLinkSC></MenuItemSC>
      <MenuItemSC><NavLinkSC activeClassName="active" href={ROUTES.CMS_QUALIFICATIONS}>Qualifications</NavLinkSC></MenuItemSC>
      <MenuItemSC><NavLinkSC activeClassName="active" href={ROUTES.CMS_TAGS}>Tags</NavLinkSC></MenuItemSC>
      <MenuItemSC><NavLinkSC activeClassName="active" href={ROUTES.CMS_USERS}>Users</NavLinkSC></MenuItemSC>
      <MenuItemSC><NavLinkSC activeClassName="active" href={ROUTES.CMS_EMAIL_TEMPLATES}>Email templates</NavLinkSC></MenuItemSC>
      <MenuItemSC><NavLinkSC activeClassName="active" href={ROUTES.ADMIN_LISTINGS_SKIPPERS}>Skippers</NavLinkSC></MenuItemSC>
      <MenuItemSC><NavLinkSC activeClassName="active" href={ROUTES.CMS_NEWSLETTER}>Newsletter</NavLinkSC></MenuItemSC>
      <MenuItemSC><NavLinkSC activeClassName="active" href={ROUTES.CMS_SETTINGS}>Settings</NavLinkSC></MenuItemSC>
    </ul>
  </AsideCmsSC>
);

AsideCms.propTypes = {
  className: PropTypes.string,
};

export default AsideCms;
