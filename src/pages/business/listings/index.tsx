import useI18n from 'i18n/useI18n';
import ROUTES from 'utils/vars/routes';
import Permission from 'auth/Permission';
import withAuth from 'auth/withAuth';
import Status from 'utils/vars/commons/Status';
import LayoutDefault from 'components/layout/LayoutDefault';
import Typography from '@mui/material/Typography';
import CrewListingTeaser from 'components/business/CrewListingTeaser';
import { getSkipperListingUrl } from 'utils/helpers/listing/crew-helpers';
import useCrewListings from 'hooks/listings/useCrewListings';
import styles from 'pages/business/listings/ListingsPage.module.scss';

const ListingsPage = () => {
  const { t } = useI18n();
  const { crews, onChangeStatus, onDelete } = useCrewListings();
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
            userPhoto={crew.userPhoto.small}
            edit={crew.status === Status.DRAFT ? getSkipperListingUrl(crew.id) : ROUTES.BUSINESS_LISTINGS_SKIPPERS(crew.id)}
            availability={ROUTES.LISTING_CREW_AVAILABILITY(crew.id)}
            preview={ROUTES.PROFILES_ID(crew.id)}
            onChangeStatus={(status: Status) => onChangeStatus(crew.id, status)}
            onDelete={() => onDelete(crew.id)}
          />
        ))}
      </div>
    </LayoutDefault>
  );
};

export default withAuth(ListingsPage, [Permission.BUSINESS]);
