import {AuthUtils, Permission, useAuthenticated, withAuth} from 'auth';
import useI18n from 'i18n/useI18n';
import ROUTES from 'utils/vars/routes';
import Typography from 'components/general/typography/Typography';
import LayoutDefault from 'components/layout/LayoutDefault';
import SettingsItem from 'components/settings/SettingsItem';
import {
  LockIcon,
  CreditCardIcon,
  PhotoCameraIcon,
  BusinessCenterIcon
} from 'components/general/icons';
import styled from 'styled-components';

const ContainerSC = styled.div`
  width: 100%;
  display: grid;
  gap: ${props => props.theme.space.small};
  ${({ theme }) => theme.media.tablet`
    display: grid;
    grid-template-columns: 1fr 1fr;
  `}
  ${({ theme }) => theme.media.laptop`
    grid-template-columns: 1fr 1fr 1fr;
  `}
`;

const SettingsPage = () => {
  const { t } = useI18n();
  const { authorities } = useAuthenticated();
  return (
    <LayoutDefault>
      <Typography variant="h4">{t('settings.title')}</Typography>
      <ContainerSC>
        {/*<SettingsItem*/}
        {/*  href={ROUTES.SETTINGS_IMAGE}*/}
        {/*  icon={<PhotoCameraIcon />}*/}
        {/*  title={t('settings.profile.photo.title')}*/}
        {/*  description={t('settings.profile.photo.description')}*/}
        {/*/>*/}
        <SettingsItem
          href={ROUTES.SETTINGS_PERSONAL}
          icon={<LockIcon />}
          title={t('settings.personal.security.title')}
          description={t('settings.personal.security.description')}
        />
        {AuthUtils.checkPermissions(authorities, [Permission.BUSINESS]) && (
          <SettingsItem
            href={ROUTES.SETTINGS_COMPANY_DETAILS}
            icon={<BusinessCenterIcon />}
            title={t('settings.company.title')}
            description={t('settings.company.description')}
          />
        )}
        {AuthUtils.checkPermissions(authorities, [Permission.BUSINESS]) && (
          <SettingsItem
            href={ROUTES.SETTINGS_PAYMENTS_PAYOUTS}
            icon={<CreditCardIcon />}
            title={t('settings.payout.title')}
            description={t('settings.payout.description')}
          />
        )}
      </ContainerSC>
    </LayoutDefault>
  );
};

export default withAuth(SettingsPage);
