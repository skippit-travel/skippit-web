import { useState } from 'react';
import useI18n from 'i18n/useI18n';
import { Permission, withAuth } from 'auth';
import ROUTES from 'utils/vars/routes';
import Status from 'utils/vars/commons/Status';
import { DashboardHomeCrumb } from 'utils/breadcrumb-utils';
import { ProfileListingSteps } from 'utils/helpers/listing/crew-helpers';
import LayoutDefault from 'components/layout/LayoutDefault';
import ListingsItem from 'components/business/ListingsItem';
import Typography from 'components/general/typography/Typography';
import Breadcrumb from 'components/general/breadcrumb/Breadcrumb';
import { AccountBoxIcon, DirectionsBoat } from 'components/general/icons';
import useCrewListingTeaser from 'components/business/profile/useCrewListingTeaser';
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

const CrewListingUrl = Object.values(ProfileListingSteps)
  .filter(step => step.isFirst)[0]
  .path;

const ListingsPage = () => {
  const { t } = useI18n();
  const crewTeaser = useCrewListingTeaser();
  const [yachts, setYachts] = useState([]);
  return (
    <LayoutDefault isBusinessView>
      <Breadcrumb
        homeCrumb={DashboardHomeCrumb}
      />
      <Typography variant="h4" component="h2">{t('business.listings.title')}</Typography>
      <ContainerSC>
        {
          crewTeaser.id && (
            <ListingsItem
              icon={<AccountBoxIcon fontSize="large" />}
              userPhoto={crewTeaser.userPhoto.small}
              title={t('business.listings.profile.title')}
              description={t('business.listings.profile.description')}
              preview={`/profiles/${crewTeaser.id}`}
              edit={crewTeaser.status === Status.DRAFT ? CrewListingUrl : ROUTES.LISTING_CREW_EDIT}
              availability={ROUTES.LISTING_CREW_AVAILABILITY}
            />
          )
        }
        {
          yachts.map(yacht => (
            <ListingsItem
              key={yacht.id}
              icon={<DirectionsBoat fontSize="large" />}
              title={yacht.title}
              description={t('business.listings.yacht.description')}
              preview={`yachts/${yacht.id}`}
              edit={ROUTES.LISTING_YACHT(yacht.id)}
              availability={ROUTES.LISTING_YACHT_AVAILABILITY(yacht.id)}
            />
          ))
        }
      </ContainerSC>
    </LayoutDefault>
  );
};

export default withAuth(ListingsPage, [Permission.BUSINESS]);
