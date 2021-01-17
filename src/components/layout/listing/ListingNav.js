import PropTypes from 'prop-types';
import useI18n from 'i18n/useI18n';
import { useRouter } from 'next/router';
import { ListingStepShape } from 'components/layout/listing/layout-listing-shapes';
import { darken } from 'polished';
import styled from 'styled-components';

const NavSC = styled.nav`
`;
const NavItemLinkSC = styled.button`
  width: 100%;
  display: flex;
  padding-top: ${props => props.theme.space.xsmall};
  padding-bottom: ${props => props.theme.space.xsmall};
  padding-left: ${props => props.theme.space.external};
  padding-right: ${props => props.theme.space.external};
  text-decoration: none;
  border: none;
  outline: none;
  background: none;
  cursor: pointer;
  font-size: 1em;
  &:hover {
    background: ${props => darken(0.05, props.theme.palette.background.aside)};
  }
  &.active {
    background: ${props => darken(0.05, props.theme.palette.background.aside)};
    border-right: 4px solid #333;
  }
`;

const ListingNav = ({ items, onSubmit, className }) => {
  const { t } = useI18n();
  const router = useRouter();
  return (
    <NavSC className={className}>
      {
        Object.keys(items).map(key => (
          <NavItemLinkSC
            key={items[key].label}
            href={items[key].href}
            onClick={() => onSubmit(key)}
            className={items[key].path === router.asPath ? 'active' : ''}
          >
            {t(items[key].label)}
          </NavItemLinkSC>
        ))
      }
    </NavSC>
  );
};

ListingNav.propTypes = {
  items: PropTypes.objectOf(ListingStepShape).isRequired,
  onSubmit: PropTypes.func.isRequired,
  className: PropTypes.string,
};

ListingNav.defaultProps = {
  className: '',
};

export default ListingNav;
