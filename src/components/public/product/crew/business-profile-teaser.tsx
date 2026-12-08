import Image from 'next/image';
import useI18n from 'i18n/use-i18n';
import { format } from 'utils/date';
import Link from 'next/link';
import { OfferDef } from 'utils/shapes/offer-shape';
import { formatCurrency } from 'utils/helpers/locale-helpers';
import Typography from '@mui/material/Typography';
import { SkipperTeaserDef } from 'utils/shapes/product/skipper-def';
import styles from 'components/public/product/crew/business-profile-teaser.module.scss';
const userPlaceholder = '/img/user-placeholder-160.png';

type Props = {
  account: SkipperTeaserDef;
  offer?: OfferDef | null;
  href: string;
  target?: string;
  size?: 'large' | 'small' | 'smallBelowDesktopXLarge';
};

const BusinessProfileTeaser = ({ account, offer, href, target = '_self', size = 'large' }: Props) => {
  const { t } = useI18n();
  return (
    <Link href={href} target={target} className={`${styles.container} ${styles[size] ?? ''}`}>
      <div className={styles.photoContainer}>
        <Image width={200} height={200} alt="profile" src={account?.user?.photo?.thumbnail ?? userPlaceholder} className={styles.img} />
      </div>
      <div className={styles.info}>
        <div className={styles.infoTop}>
          {account?.name && (
            <Typography variant="h5" className={styles.infoHeading}>
              {account.name}
            </Typography>
          )}
          {account.completedTrips && (
            <div className={styles.infoItem}>
              {t('BusinessProfileTeaser.completedTrips', { smart_count: account.completedTrips })}
            </div>
          )}
          {!account.completedTrips && (
            <div className={styles.infoItem}>{t('BusinessProfileTeaser.newMember')}</div>
          )}
          {account?.insertedAt && (
            <div className={styles.infoItem}>
              <span>{`${t('public.search.teaser.account.member.since')}:`}</span>
              <span>{format(new Date(account?.insertedAt), 'PP')}</span>
            </div>
          )}
        </div>
        <div className={styles.infoBottom}>
          {offer && (
            <Typography variant="body2" component="span" className={styles.infoCost}>
              {formatCurrency(offer?.total)}
            </Typography>
          )}
        </div>
      </div>
    </Link>
  );
};

export default BusinessProfileTeaser;
