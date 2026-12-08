import withAuth from 'auth/with-auth';
import useI18n from 'i18n/use-i18n';
import { format } from 'utils/date';
import ROUTES from 'utils/vars/routes';
import { toSearchParams } from 'utils/url-helpers';
import { useRouter } from 'next/router';
import useSWR from 'swr';
import { trackLoading } from 'components/general/loading/loading-store';
import api from 'actions/api';
import { paths } from 'actions/paths';
import Button from '@mui/material/Button';
import Link from 'next/link';
import useSkipperMeInfo from 'hooks/me/use-skipper-me-info';
import LayoutDefault from 'components/layout/layout-default';
import { getBookEnabled } from 'utils/helpers/booking-helpers';
import { useState } from 'react';
import type { Query } from 'actions/api';
import EventIcon from '@mui/icons-material/Event';
import NavigateBeforeIcon from '@mui/icons-material/NavigateBefore';
import OverviewOffer from 'components/public/book/overview/overview-offer';
import BookSkipperSection from 'components/public/book/overview/book-skipper-section';
import { transformBookSkipperOverview } from 'utils/transform/booking/transform-booking';
import styles from 'pages/book/skippers/book-skipper-page.module.scss';

const BookSkipperPage = () => {
  const { t } = useI18n();
  const router = useRouter();
  const { id, ...backQuery } = router.query;
  const back = { pathname: `${ROUTES.PROFILES}/${id}`, query: backQuery };
  const { from, to, guests, departure } = router.query;
  const { data: overviewData } = useSWR<Parameters<typeof transformBookSkipperOverview>[0]>(
    id && from && to ? [paths.bookingsOverview, { product: id, from, to, guests, departure } satisfies Query] : null
  );
  const overview = overviewData && transformBookSkipperOverview(overviewData);
  const [message, setMessage] = useState('');

  const productHref = `${ROUTES.PROFILES}/${overview?.product?.id}?${toSearchParams({ from: router.query.from, to: router.query.to })}`;
  const fullRefundDate = overview?.cancellation ? format(new Date(overview.cancellation.fullRefundDate), 'MMMM dd') : null;
  const partialRefundDate = overview?.cancellation ? format(new Date(overview.cancellation.partialRefundDate), 'MMMM dd') : null;

  const meInfo = useSkipperMeInfo(router.query.id);
  const isBookEnabled = getBookEnabled(!!overview?.offer, meInfo?.isOwner);

  const onBook = () => {
    if (!router.query.id || !router.query.from || !router.query.to || !router.query.guests) {
      return;
    }
    trackLoading(
      api.post<{ bookingId: number; skipPayment: boolean }>(paths.bookings, {
        product: router.query.id,
        from: router.query.from,
        to: router.query.to,
        guests: router.query.guests,
        departure: router.query.departure,
        message,
      })
    ).then(res => {
      router.push({
        pathname: res.data.skipPayment ? ROUTES.BOOK_SUCCESS : ROUTES.PAYMENTS_BANK,
        query: { bookingId: res.data.bookingId },
      });
    });
  };

  return (
    <LayoutDefault>
      <div className={styles.container}>
        <div className={styles.content}>
          <BookSkipperSection title={t('BookSkipperPage.details.title')}>
            {overview?.requestParams.from && (
              <div className={styles.detailItem}>
                <span className={styles.detailItemLabel}>{t('BookSkipperPage.details.checkIn')}</span>
                <span className={styles.detailItemValue}>{format(new Date(overview.requestParams.from), 'dd MMMM')}</span>
              </div>
            )}
            {overview?.requestParams.to && (
              <div className={styles.detailItem}>
                <span className={styles.detailItemLabel}>{t('BookSkipperPage.details.checkOut')}</span>
                <span className={styles.detailItemValue}>{format(new Date(overview.requestParams.to), 'dd MMMM')}</span>
              </div>
            )}
            {overview?.requestParams.departure && (
              <div className={styles.detailItem}>
                <span className={styles.detailItemLabel}>{t('BookSkipperPage.details.departure')}</span>
                <span className={styles.detailItemValue}>{overview.requestParams.departure.name}</span>
              </div>
            )}
            {overview?.requestParams.guests && (
              <div className={styles.detailItem}>
                <span className={styles.detailItemLabel}>{t('BookSkipperPage.details.guests')}</span>
                <span className={styles.detailItemValue}>{overview.requestParams.guests}</span>
              </div>
            )}
          </BookSkipperSection>
          <BookSkipperSection title={t('BookSkipperPage.messageSkipper.title')}>
            <p className={styles.messageDescription}>{t('BookSkipperPage.messageSkipper.description')}</p>
            <textarea
              value={message}
              autoComplete="off"
              onChange={e => setMessage(e.target.value)}
              placeholder={t('BookSkipperPage.messageSkipper.placeholder')}
              className={styles.messageInput}
            />
          </BookSkipperSection>
          <BookSkipperSection title={t('BookSkipperPage.cancellation.title')}>
            <div className={styles.cancellationItem}>{t('BookingDetailsContent.refund.full', { date: fullRefundDate })}</div>
            <div className={styles.cancellationItem}>
              {t('BookingDetailsContent.refund.partial', { dateAfter: fullRefundDate, dateBefore: partialRefundDate })}
            </div>
            <div className={styles.cancellationItem}>{t('BookingDetailsContent.refund.no', { date: partialRefundDate })}</div>
          </BookSkipperSection>
          <div className={`${styles.section} ${styles.requestExplanation}`}>
            <EventIcon />
            <div className={styles.requestExplanationInfo}>
              <span className={styles.requestExplanationTitle}>{t('BookSkipperPage.request-explanation.title')}</span>
              <span className={styles.requestExplanationCharge}>{t('BookSkipperPage.request-explanation.charge')}</span>
            </div>
          </div>
          <div className={`${styles.section} ${styles.actions}`}>
            <Link href={back} className={styles.back}>
              <NavigateBeforeIcon />
              {t('BookSkipperPage.back')}
            </Link>
            <Button type="button" color="primary" variant="contained" onClick={onBook} disabled={!isBookEnabled} className={styles.submit}>
              {t('BookSkipperPage.submit')}
            </Button>
          </div>
        </div>
        <aside>
          {overview?.offer && (
            <OverviewOffer
              from={String(from)}
              to={String(to)}
              product={overview.product}
              productHref={productHref}
              offer={overview.offer}
            />
          )}
        </aside>
      </div>
    </LayoutDefault>
  );
};

export default withAuth(BookSkipperPage);
