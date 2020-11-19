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
  &:hover {
    background: ${props => darken(0.05, props.theme.palette.background.aside)};
  }
  &.active {
    background: ${props => darken(0.05, props.theme.palette.background.aside)};
    border-right: 4px solid #333;
  }
`;

const BusinessProfileListingWizardAside = ({ className }) => {
  const { t } = useI18n();
  return (
    <NavSC className={className}>
      <NavItemSC>
        <NavItemLinkSC
          href="/business/profile/listing/basics"
          activeClassName="active"
        >
          {t('business.listing.profile.aside.basics')}
        </NavItemLinkSC>
      </NavItemSC>
      <NavItemSC>
        <NavItemLinkSC
          href="/business/profile/listing/photo"
          activeClassName="active"
        >
          {t('business.listing.profile.aside.photo')}
        </NavItemLinkSC>
      </NavItemSC>
      <NavItemSC>
        <NavItemLinkSC
          href="/business/profile/listing/details"
          activeClassName="active"
        >
          {t('business.listing.profile.aside.details')}
        </NavItemLinkSC>
      </NavItemSC>
      <NavItemSC>
        <NavItemLinkSC
          href="/business/profile/listing/licence"
          activeClassName="active"
        >
          {t('business.listing.profile.aside.licence')}
        </NavItemLinkSC>
      </NavItemSC>
      <NavItemSC>
        <NavItemLinkSC
          href="/business/profile/listing/availability"
          activeClassName="active"
        >
          {t('business.listing.profile.aside.availability')}
        </NavItemLinkSC>
      </NavItemSC>
    </NavSC>
  );
};

BusinessProfileListingWizardAside.propTypes = {
  className: PropTypes.string,
};

BusinessProfileListingWizardAside.defaultProps = {
  className: '',
};

export default BusinessProfileListingWizardAside;
