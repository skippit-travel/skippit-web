import Image from 'next/image';
import Rating from 'components/general/Rating';
import Link from 'components/general/link/Link';
import { YachtTeaserDef } from 'utils/shapes/product/YachtShape';
import Typography from 'components/general/typography/Typography';
import styles from 'components/public/product/yacht/YachtTeaser.module.css';
import { formatCurrency } from '../../../../utils/helpers/locale-helpers';
import { OfferDef } from '../../../../utils/shapes/OfferShape';

const userPlaceholder = '/img/user-placeholder-160.png';

type Props = {
  yacht: YachtTeaserDef;
  offer?: OfferDef | null;
  href: string;
  target?: string;
};

const YachtTeaser = ({ yacht, offer, href, target = '_self' }: Props) => {
  return (
    <Link href={href} target={target} className={styles.container}>
      <div className={styles.photoContainer}>
        <Image width={200} height={200} alt={yacht?.name} src={yacht?.image?.thumbnail ?? userPlaceholder} className={styles.img} />
      </div>
      <div className={styles.info}>
        <div className={styles.infoTop}>
          {yacht?.name && (
            <Typography variant="h5" className={styles.infoHeading}>
              {yacht.name}
            </Typography>
          )}
          <div className={styles.infoItem}>15 Completed trips</div>
          {/*{*/}
          {/*  yacht?.insertedAt && (*/}
          {/*    <div className={styles.infoItem}>*/}
          {/*      <span>{`${t('public.search.teaser.account.member.since')}:`}</span>*/}
          {/*      <span>{format(new Date(yacht.insertedAt), 'PP')}</span>*/}
          {/*    </div>*/}
          {/*  )*/}
          {/*}*/}
        </div>
        <div className={styles.infoBottom}>
          <Rating score={4.9} totalReviews={345} />
          {offer && (
            <Typography variant="body2" component="span" className={styles.infoCost}>
              {formatCurrency(offer?.total)}
            </Typography>
          )}
          {/*<Typography variant="span" className={styles.infoCost}>*/}
          {/*  {account?.offer?.total}*/}
          {/*  &nbsp;&euro;*/}
          {/*</Typography>*/}
        </div>
      </div>
    </Link>
  );
};

export default YachtTeaser;
