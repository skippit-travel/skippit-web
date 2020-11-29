import PropTypes from 'prop-types';
import useI18n from 'i18n/useI18n';
import NavLink from 'components/general/link/NavLink';
import { darken } from 'polished';
import styled from 'styled-components';

const NavSC = styled.nav`
`;
const NavItemSC = styled.div`
`;
const NavItemLinkSC = styled(NavLink)`
  width: 100%;
  display: flex;
  padding-top: ${props => props.theme.space.xsmall};
  padding-bottom: ${props => props.theme.space.xsmall};
  padding-left: ${props => props.theme.space.external};
  padding-right: ${props => props.theme.space.external};
  text-decoration: none;
  &:hover {
    background: ${props => darken(0.05, props.theme.palette.background.aside)};
  }
  &.active {
    background: ${props => darken(0.05, props.theme.palette.background.aside)};
    border-right: 4px solid #333;
  }
`;

const ListingNav = ({ items, className }) => {
  const { t } = useI18n();
  return (
    <NavSC className={className}>
      {
        items.map(item => (
          <NavItemSC key={item.href}>
            <NavItemLinkSC
              href={item.href}
              activeClassName="active"
            >
              {t(item.label)}
            </NavItemLinkSC>
          </NavItemSC>
        ))
      }
    </NavSC>
  );
};

const NavItemShape = PropTypes.shape({
  href: PropTypes.string.isRequired,
  label: PropTypes.string.isRequired,
});

ListingNav.propTypes = {
  items: PropTypes.arrayOf(NavItemShape).isRequired,
  className: PropTypes.string,
};

ListingNav.defaultProps = {
  className: '',
};

export { NavItemShape };
export default ListingNav;
