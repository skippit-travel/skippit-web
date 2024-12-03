import React from 'react';
import useI18n from 'i18n/useI18n';
import PropTypes from 'prop-types';
import Link from 'components/general/link/Link';
import Rating from 'components/general/Rating';
import Typography from 'components/general/typography/Typography';
import { YachtTeaserShape } from 'utils/shapes/product/YachtShape';
import styles from 'components/public/product/yacht/YachtTeaser.module.css';

const userPlaceholder = '/img/user-placeholder-160.png';

const YachtTeaser = ({ yacht, href, target = '_self' }) => {
  const { t } = useI18n();
  return (
    <Link href={href} target={target} className={styles.container}>
      <div className={styles.photoContainer}>
        <img alt={yacht?.name} src={yacht?.image?.thumbnail ?? userPlaceholder} className={styles.img} />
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
          {/*<Typography variant="span" className={styles.infoCost}>*/}
          {/*  {account?.offer?.total}*/}
          {/*  &nbsp;&euro;*/}
          {/*</Typography>*/}
        </div>
      </div>
    </Link>
  );
};

YachtTeaser.propTypes = {
  yacht: YachtTeaserShape.isRequired,
  href: PropTypes.string.isRequired,
  target: PropTypes.string,
};

export default YachtTeaser;
