import { withAuth } from 'auth';
import useI18n from 'i18n/useI18n';
import ROUTES from 'utils/vars/routes';
import NavigateNextIcon from '@material-ui/icons/NavigateNext';
import Typography from 'components/general/typography/Typography';
import Link from 'components/general/link/Link';
import LayoutDefault from 'components/layout/LayoutDefault';
import mediaQueries from 'utils/media-queries';
import styled from 'styled-components';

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
  border-radius: max(0px,min(8px,((100vw - 4px) - 100%) * 9999)) / 8px;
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
          {t('settings.profile.photo')}
          <NavigateNextIcon />
        </SettingsItemSC>
        <SettingsItemSC href={ROUTES.SETTINGS_PERSONAL}>
          {t('settings.personal.security')}
          <NavigateNextIcon />
        </SettingsItemSC>
        <SettingsItemSC href={ROUTES.SETTINGS_PAYMENTS_PAYOUTS}>
          {t('settings.payout')}
          <NavigateNextIcon />
        </SettingsItemSC>
      </ContainerSC>
    </LayoutDefault>
  );
};

export default withAuth(SettingsPage);
