import qs from 'query-string';
import { withAuth } from 'auth';
import useI18n from 'i18n/useI18n';
import { format } from 'utils/date';
import ROUTES from 'utils/vars/routes';
import { useRouter } from 'next/router';
import { Backend, ajaxService } from 'actions';
import Button from 'components/general/button';
import Link from 'components/general/link/Link';
import useSkipperMeInfo from 'hooks/me/useSkipperMeInfo';
import LayoutDefault from 'components/layout/LayoutDefault';
import { getBookEnabled } from 'utils/helpers/booking-helpers';
import { useMemo, useState, useEffect, useCallback } from 'react';
import { EventIcon, NavigateBeforeIcon } from 'components/general/icons';
import OverviewOffer from 'components/public/book/overview/OverviewOffer';
import BookSkipperSection from 'components/public/book/overview/BookSkipperSection';
import { transformBookSkipperOverview } from 'utils/transform/booking/transform-booking';
import styles from 'pages/book/skippers/BookSkipperPage.module.css';

const BookSkipperPage = () => {
  const { t } = useI18n();
  const router = useRouter();
  const back = useMemo(() => {
    const { id, ...query } = router.query;
    return { pathname: `${ROUTES.PROFILES}/${id}`, query };
  }, [router]);
  const [overview, setOverview] = useState({});
  const [message, setMessage] = useState('');

  const productHref = `${ROUTES.PROFILES}/${overview?.product?.id}?${qs.stringify({ from: router.query.from, to: router.query.to })}`;
  const fullRefundDate = overview?.cancellation ? format(new Date(overview.cancellation.fullRefundDate), 'MMMM dd') : null;
  const partialRefundDate = overview?.cancellation ? format(new Date(overview.cancellation.partialRefundDate), 'MMMM dd') : null;

  const meInfo = useSkipperMeInfo(router.query.id);
  const isBookEnabled = getBookEnabled(!!overview.offer, meInfo?.isOwner);

  useEffect(() => {
    if (router.query.id && router.query.from && router.query.to) {
      ajaxService
        .get(Backend.BOOKINGS_OVERVIEW, {
          product: router.query.id,
          from: router.query.from,
          to: router.query.to,
          guests: router.query.guests,
          departure: router.query.departure,
        })
        .then(res => setOverview(transformBookSkipperOverview(res.data)));
    }
  }, [router.query]);

  const onBook = useCallback(() => {
    if (!router.query.id || !router.query.from || !router.query.to || !router.query.guests) {
      return;
    }
    ajaxService
      .post(Backend.BOOKINGS, {
        product: router.query.id,
        from: router.query.from,
        to: router.query.to,
        guests: router.query.guests,
        departure: router.query.departure,
        message,
      })
      .then(res => {
        router.push({
          pathname: res.data.skipPayment ? ROUTES.BOOK_SUCCESS : ROUTES.PAYMENTS_BANK,
          query: { bookingId: res.data.bookingId },
        });
      });
  }, [message, router]);

  return (
    <LayoutDefault>
      <div className={styles.container}>
        <div className={styles.content}>
          <BookSkipperSection title={t('BookSkipperPage.details.title')}>
            {overview.requestParams?.from && (
              <div className={styles.detailItem}>
                <span className={styles.detailItemLabel}>{t('BookSkipperPage.details.checkIn')}</span>
                <span className={styles.detailItemValue}>{`${format(new Date(overview.requestParams.from), 'dd MMMM')} 15:30`}</span>
              </div>
            )}
            {overview.requestParams?.to && (
              <div className={styles.detailItem}>
                <span className={styles.detailItemLabel}>{t('BookSkipperPage.details.checkOut')}</span>
                <span className={styles.detailItemValue}>{`${format(new Date(overview.requestParams.to), 'dd MMMM')} 17:30`}</span>
              </div>
            )}
            {overview.requestParams?.departure && (
              <div className={styles.detailItem}>
                <span className={styles.detailItemLabel}>{t('BookSkipperPage.details.departure')}</span>
                <span className={styles.detailItemValue}>{overview.requestParams.departure?.name}</span>
              </div>
            )}
            {overview.requestParams?.guests && (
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
          {overview.offer && (
            <OverviewOffer
              from={router.query.from}
              to={router.query.to}
              product={overview.product}
              productHref={productHref}
              amount={overview.offer.amount}
              commission={overview.offer.commission}
              vat={overview.offer.vat}
              total={overview.offer.total}
            />
          )}
        </aside>
      </div>
    </LayoutDefault>
  );
};

export default withAuth(BookSkipperPage);
