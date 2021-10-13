import { withAuth } from 'auth';
import useI18n from 'i18n/useI18n';
import ROUTES from 'utils/vars/routes';
import NavigateNextIcon from '@mui/icons-material/NavigateNext';
import Typography from 'components/general/typography/Typography';
import Link from 'components/general/link/Link';
import LayoutDefault from 'components/layout/LayoutDefault';
import mediaQueries from 'utils/media-queries';
import styled from 'styled-components';
import PhotoCameraIcon from '@mui/icons-material/PhotoCamera';
import LockIcon from '@mui/icons-material/Lock';
import CreditCardIcon from '@mui/icons-material/CreditCard';

const ContainerSC = styled.div`
  width: 100%;
  display: grid;
  gap: ${props => props.theme.space.small};
  ${mediaQueries.tablet`
    display: grid;
    grid-template-columns: 1fr 1fr;
  `}
  ${mediaQueries.desktop`
    grid-template-columns: 1fr 1fr 1fr;
  `}
`;

const SettingsItemSC = styled(Link)`
  display: inline-flex;
  justify-content: space-between;
  align-items: center;
  padding: ${props => props.theme.space.large};
  box-shadow: 0 1px 3px 0 rgba(0,0,0,0.2);
  border-radius: 10px;
  text-decoration: none;
  &:hover {
    text-decoration: underline;
  }
`;

const SettingsPage = () => {
  const { t } = useI18n();
  return (
    <LayoutDefault>
      <Typography variant="h4">{t('settings.title')}</Typography>
      <ContainerSC>
        <SettingsItemSC href={ROUTES.SETTINGS_IMAGE}>
          <PhotoCameraIcon />
          {t('settings.profile.photo')}
          <NavigateNextIcon />
        </SettingsItemSC>
        <SettingsItemSC href={ROUTES.SETTINGS_PERSONAL}>
          <LockIcon />
          {t('settings.personal.security')}
          <NavigateNextIcon />
        </SettingsItemSC>
        <SettingsItemSC href={ROUTES.SETTINGS_PAYMENTS_PAYOUTS}>
          <CreditCardIcon />
          {t('settings.payout')}
          <NavigateNextIcon />
        </SettingsItemSC>
      </ContainerSC>
    </LayoutDefault>
  );
};

export default withAuth(SettingsPage);
