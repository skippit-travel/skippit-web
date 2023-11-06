import { useEffect, useState, useMemo } from 'react';
import { withAuth } from 'auth';
import { useRouter } from 'next/router';
import useI18n from 'i18n/useI18n';
import ROUTES from 'utils/vars/routes';
import Status from 'utils/vars/commons/Status';
import { Backend, ajaxService } from 'actions';
import VisibilityIcon from '@mui/icons-material/Visibility';
import DirectionsBoat from '@mui/icons-material/DirectionsBoat';
import EventAvailableIcon from '@mui/icons-material/EventAvailable';
import Link from 'components/general/link/Link';
import LayoutDefault from 'components/layout/LayoutDefault';
import SettingsItem from 'components/settings/SettingsItem';
import Typography from 'components/general/typography/Typography';
import { ProfileListingSteps } from 'components/business/profile/helpers';
import useProfileListing from 'components/business/profile/useProfileListing';
import styled from 'styled-components';

const ContainerSC = styled.div`
  width: 100%;
  display: grid;
  gap: ${props => props.theme.space.small};
  margin-bottom: 2em;
  ${({ theme }) => theme.media.tablet`
    display: grid;
    grid-template-columns: 1fr 1fr;
  `}
  ${({ theme }) => theme.media.laptop`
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

const CrewListingUrl = Object.values(ProfileListingSteps)
  .filter(step => step.isFirst)[0]
  .path;

const MyDashboard = () => {
  const { t } = useI18n();
  const router = useRouter();
  const [bookings, setBookings] = useState([]);
  const [status, setStatus] = useState();
  const { profile } = useProfileListing(router, false);

  const profileId = useMemo(() => {
    if (profile) {
      const { id } = profile;
      return id;
    }
    return undefined;
  }, [profile]);

  useEffect(() => {
    const fetchBookings = async () => {
      const response = ajaxService.get(Backend.BOOKINGS);
      const { data: bookingData } = await response;
      setBookings(bookingData);
    };

    const fetchStatus = async () => {
      const response = ajaxService.get(Backend.BUSINESS_LISTING_PROFILE_STATUS);
      const { data: bookingData } = await response;
      setStatus(bookingData);
    };

    fetchStatus();
    fetchBookings();
  }, []);

  return (
    <LayoutDefault>
      <Typography variant="h4" component="h2">{t('mydashboard.title')}</Typography>
      <ContainerSC>
        <SettingsItem
          href={status === Status.DRAFT ? CrewListingUrl : ROUTES.BUSINESS_PROFILE_EDIT}
          icon={<DirectionsBoat />}
          title={t('mydashboard.listing.title')}
          description={t('mydashboard.listing.description')}
        />
        <SettingsItem
          href={ROUTES.BUSINESS_PROFILE_LISTING_AVAILABILITY}
          icon={<EventAvailableIcon />}
          title={t('mydashboard.availability.title')}
          description={t('mydashboard.availability.description')}
        />
        {
          status !== Status.DRAFT && profileId && (
            <SettingsItem
              href={`/profiles/${profileId}`}
              icon={<VisibilityIcon />}
              title={t('mydashboard.profile.title')}
              description={t('mydashboard.profile.description')}
            />
          )
        }
      </ContainerSC>
      <Typography variant="h5" component="h3" gutterBottom>{t('mydashboard.upcoming-bookings.title')}</Typography>
      <BookingsSC>
        {/* TODO: update this after booking funcionality */}
        {!bookings?.length
        && <p>You have no bookings yet, when guests book you the bookings will show up here.</p>}
      </BookingsSC>
    </LayoutDefault>
  );
};

export default withAuth(MyDashboard);
