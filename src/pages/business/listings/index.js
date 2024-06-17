import { useState } from 'react';
import useI18n from 'i18n/useI18n';
import ROUTES from 'utils/vars/routes';
import { Permission, withAuth } from 'auth';
import Status from 'utils/vars/commons/Status';
import { DirectionsBoat } from 'components/general/icons';
import LayoutDefault from 'components/layout/LayoutDefault';
import Typography from 'components/general/typography/Typography';
import CrewListingTeaser from 'components/business/CrewListingTeaser';
import { getSkipperListingUrl } from 'utils/helpers/listing/crew-helpers';
import useCrewListings from 'components/business/profile/useCrewListings';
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
    grid-template-columns: 1fr 1fr;
  `}
  ${({ theme }) => theme.media.desktop`
    grid-template-columns: 1fr 1fr 1fr;
  `}
  ${({ theme }) => theme.media.desktopXLarge`
    grid-template-columns: 1fr 1fr 1fr 1fr;
  `}
`;

const ListingsPage = () => {
  const { t } = useI18n();
  const { crews, onChangeStatus, onDelete } = useCrewListings();
  const [yachts, setYachts] = useState([]);
  return (
    <LayoutDefault isBusinessView>
      <Typography variant="h5" component="h3" gutterBottom>{t('business.listings.title')}</Typography>
      <ContainerSC>
        {
          crews.map(crew => (
            <CrewListingTeaser
              key={crew.id}
              status={crew.status}
              name={crew.name}
              userPhoto={crew.userPhoto.small}
              edit={crew.status === Status.DRAFT ? getSkipperListingUrl(crew.id) : ROUTES.BUSINESS_LISTINGS_SKIPPERS(crew.id)}
              availability={ROUTES.LISTING_CREW_AVAILABILITY(crew.id)}
              preview={ROUTES.PROFILES_ID(crew.id)}
              onChangeStatus={status => onChangeStatus(crew.id, status)}
              onDelete={() => onDelete(crew.id)}
            />
          ))
        }
        {
          yachts.map(yacht => (
            <CrewListingTeaser
              key={yacht.id}
              icon={<DirectionsBoat fontSize="large" />}
              title={yacht.title}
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
