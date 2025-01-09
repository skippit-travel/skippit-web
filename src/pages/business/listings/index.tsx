import { useState } from 'react';
import useI18n from 'i18n/useI18n';
import ROUTES from 'utils/vars/routes';
import { Permission, withAuth } from 'auth';
import Status from 'utils/vars/commons/Status';
import { DirectionsBoat } from 'components/general/icons';
import LayoutDefault from 'components/layout/LayoutDefault';
import { YachtTeaserDef } from 'utils/shapes/product/YachtShape';
import Typography from 'components/general/typography/Typography';
import CrewListingTeaser from 'components/business/CrewListingTeaser';
import { getSkipperListingUrl } from 'utils/helpers/listing/crew-helpers';
import useCrewListings from 'components/business/profile/useCrewListings';
import styles from 'pages/business/listings/ListingsPage.module.scss';

const ListingsPage = () => {
  const { t } = useI18n();
  const { crews, onChangeStatus, onDelete } = useCrewListings();
  const [yachts, setYachts] = useState<YachtTeaserDef[]>([]);
  return (
    <LayoutDefault isBusinessView>
      <Typography variant="h5" component="h3" gutterBottom>
        {t('business.listings.title')}
      </Typography>
      <div className={styles.container}>
        {crews.map(crew => (
          <CrewListingTeaser
            key={crew.id}
            status={crew.status}
            name={crew.name}
            userPhoto={crew.userPhoto?.small}
            edit={crew.status === Status.DRAFT ? getSkipperListingUrl(crew.id) : ROUTES.BUSINESS_LISTINGS_SKIPPERS(crew.id)}
            availability={ROUTES.LISTING_CREW_AVAILABILITY(crew.id)}
            preview={ROUTES.PROFILES_ID(crew.id)}
            onChangeStatus={(status: Status) => onChangeStatus(crew.id, status)}
            onDelete={() => onDelete(crew.id)}
          />
        ))}
        {yachts.map(yacht => (
          <CrewListingTeaser
            key={yacht.id}
            // icon={<DirectionsBoat fontSize="large" />}
            status={yacht.status}
            name={yacht.name}
            userPhoto={{}}
            edit={ROUTES.LISTING_YACHT(yacht.id)}
            availability={ROUTES.LISTING_YACHT_AVAILABILITY(yacht.id)}
            preview={`yachts/${yacht.id}`}
            onChangeStatus={() => {}}
            onDelete={() => {}}
          />
        ))}
      </div>
    </LayoutDefault>
  );
};

export default withAuth(ListingsPage, [Permission.BUSINESS]);
