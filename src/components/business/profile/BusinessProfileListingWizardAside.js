import PropTypes from 'prop-types';
import styled from 'styled-components';
import useI18n from 'i18n/useI18n';
import Link from 'components/general/link/Link';

const AsideSC = styled.aside``;
const AsideUlSC = styled.ul``;
const AsideLiSC = styled.li``;

const BusinessProfileListingWizardAside = ({ className }) => {
  const { t } = useI18n();
  return (
    <AsideSC className={className}>
      <AsideUlSC>
        <AsideLiSC>
          <Link href="/business/profile/basics">{t('business.listing.profile.aside.basics')}</Link>
        </AsideLiSC>
        <AsideLiSC>
          <Link href="/business/profile/photo">{t('business.listing.profile.aside.photo')}</Link>
        </AsideLiSC>
        <AsideLiSC>
          <Link href="/business/profile/details">{t('business.listing.profile.aside.details')}</Link>
        </AsideLiSC>
        <AsideLiSC>
          <Link href="/business/profile/licence">{t('business.listing.profile.aside.licence')}</Link>
        </AsideLiSC>
      </AsideUlSC>
    </AsideSC>
  );
};

BusinessProfileListingWizardAside.propTypes = {
  className: PropTypes.string,
};

BusinessProfileListingWizardAside.defaultProps = {
  className: '',
};

export default BusinessProfileListingWizardAside;
