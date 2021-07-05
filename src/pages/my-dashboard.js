import { useEffect } from 'react';
import LayoutDefault from 'components/layout/LayoutDefault';
import { withAuth } from 'auth';
import Typography from 'components/general/typography/Typography';
import mediaQueries from 'utils/media-queries';
import styled from 'styled-components';
import useI18n from 'i18n/useI18n';
import ROUTES from 'utils/vars/routes';
import NavigateNextIcon from '@material-ui/icons/NavigateNext';
import Link from 'components/general/link/Link';
import DirectionsBoat from '@material-ui/icons/DirectionsBoat';
import EventAvailableIcon from '@material-ui/icons/EventAvailable';
import { Backend, ajaxService } from 'actions';

const ContainerSC = styled.div`
  width: 100%;
  display: grid;
  gap: ${props => props.theme.space.small};
  margin-bottom: 2em;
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

const BookingsSC = styled.div`
  width: 100%;
`;

const MyDashboard = () => {
  const { t } = useI18n();

  useEffect(async () => {
    ajaxService.get(Backend.BUSINESS_LISTING_PROFILE_STATUS).then(data => console.log(data));
    ajaxService.get(Backend.BOOKINGS).then(data => console.log(data));
  }, []);

  return (
    <LayoutDefault>
      <Typography variant="h4" component="h2">{t('mydashboard.title')}</Typography>
      <ContainerSC>
        <SettingsItemSC href={ROUTES.BUSINESS_LISTINGS}>
          <DirectionsBoat />
          {t('mydashboard.listing.title')}
          <NavigateNextIcon />
        </SettingsItemSC>
        <SettingsItemSC href={ROUTES.BUSINESS_PROFILE_LISTING_AVAILABILITY}>
          <EventAvailableIcon />
          {t('mydashboard.availability.title')}
          <NavigateNextIcon />
        </SettingsItemSC>
      </ContainerSC>
      <Typography variant="h5" component="h3" gutterBottom>{t('mydashboard.upcoming-bookings.title')}</Typography>
      <BookingsSC>
        {/* dynamically show the no-bookings message below */}
        <p>You have no bookings yet, when guests book you the bookings will show up here.</p>
      </BookingsSC>
    </LayoutDefault>
  );
};

export default withAuth(MyDashboard);
