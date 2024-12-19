import useI18n from 'i18n/useI18n';
import { format } from 'utils/date';
import Rating from 'components/general/Rating';
import Link from 'components/general/link/Link';
import { OfferDef } from 'utils/shapes/OfferShape';
import { formatCurrency } from 'utils/helpers/locale-helpers';
import Typography from 'components/general/typography/Typography';
import { SkipperTeaserDef } from 'utils/shapes/product/SkipperDef';
import styles from 'components/public/product/crew/BusinessProfileTeaser.module.css';
const userPlaceholder = '/img/user-placeholder-160.png';

type Props = {
  account: SkipperTeaserDef,
  offer?: OfferDef,
  href: string,
  target?: string,
  isSmall?: boolean
}

const BusinessProfileTeaser = ({ account, offer, href, target = '_self', isSmall = false }: Props) => {
  const { t } = useI18n();
  return (
    <Link href={href} target={target} className={`${styles.container} ${isSmall ? 'isSmall' : ''}`}>
      <div className={`${styles.photoContainer} ${isSmall ? 'isSmall' : ''}`}>
        <img
          alt="profile"
          src={account?.user?.photo?.thumbnail ?? userPlaceholder}
          className={styles.img}
        />
      </div>
      <div className={`${styles.info} ${isSmall ? 'isSmall' : ''}`}>
        <div className={styles.infoTop}>
          {
            account?.name && (
              <Typography variant="h5" className={`${styles.infoHeading} ${isSmall ? 'isSmall' : ''}`}>
                {account.name}
              </Typography>
            )
          }
          {
            account.completedTrips && (
              <div className={`${styles.infoItem} ${isSmall ? 'isSmall' : ''}`}>
                {t('BusinessProfileTeaser.completedTrips', { smart_count: account.completedTrips })}
              </div>
            )
          }
          {
            !account.completedTrips && (
              <div className={`${styles.infoItem} ${isSmall ? 'isSmall' : ''}`}>{t('BusinessProfileTeaser.newMember')}</div>
            )
          }
          {
            account?.insertedAt && (
              <div className={`${styles.infoItem} ${isSmall ? 'isSmall' : ''}`}>
                <span>{`${t('public.search.teaser.account.member.since')}:`}</span>
                <span>{format(new Date(account?.insertedAt), 'PP')}</span>
              </div>
            )
          }
        </div>
        <div className={styles.infoBottom}>
          <Rating
            score={4.9}
            totalReviews={345}
          />
          {
            offer && (
              <Typography variant="body2" component="span" className={styles.infoCost}>{formatCurrency(offer?.total)}</Typography>
            )
          }
        </div>
      </div>
    </Link>
  );
};

export default BusinessProfileTeaser;
