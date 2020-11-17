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
          <Link href="/business/profile/listing/basics">{t('business.listing.profile.aside.basics')}</Link>
        </AsideLiSC>
        <AsideLiSC>
          <Link href="/business/profile/listing/photo">{t('business.listing.profile.aside.photo')}</Link>
        </AsideLiSC>
        <AsideLiSC>
          <Link href="/business/profile/listing/details">{t('business.listing.profile.aside.details')}</Link>
        </AsideLiSC>
        <AsideLiSC>
          <Link href="/business/profile/listing/licence">{t('business.listing.profile.aside.licence')}</Link>
        </AsideLiSC>
        <AsideLiSC>
          <Link href="/business/profile/listing/availabilities">{t('business.listing.profile.aside.availabilities')}</Link>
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
