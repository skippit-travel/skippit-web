import { useMemo, useState, useEffect, useCallback } from 'react';
import qs from 'query-string';
import { withAuth } from 'auth';
import useI18n from 'i18n/useI18n';
import { format } from 'utils/date';
import ROUTES from 'utils/vars/routes';
import { useRouter } from 'next/router';
import { Backend, ajaxService } from 'actions';
import Button from 'components/general/button';
import Link from 'components/general/link/Link';
import { getUserPlaceholderImage } from 'utils/media-utils';
import LayoutDefault from 'components/layout/LayoutDefault';
import Typography from 'components/general/typography/Typography';
import { EventIcon, NavigateBeforeIcon } from 'components/general/icons';
import OverviewOffer from 'components/public/book/overview/OverviewOffer';
import BookSkipperSection from 'components/public/book/overview/BookSkipperSection';
import { transformBookSkipperOverview } from 'utils/transform/book/transform-book-overview';
import styles from 'pages/payments/BookSkipperPage.module.css';
import styled from 'styled-components';

const userPlaceholder = getUserPlaceholderImage();


const BookSkipperSC = styled.div`
  display: flex;
  gap: ${({ theme }) => theme.space.large};
`;
const ContentSC = styled.div`
  flex: 1;
`;
const SkipperSC = styled.div`
  padding-left: ${({ theme }) => theme.space.xsmall};
  padding-right: ${({ theme }) => theme.space.xsmall};
  display: flex;
  gap: ${({ theme }) => theme.space.medium};
`;
const SectionSC = styled.div`
  margin-top: ${({ theme }) => theme.space.medium};
  padding-top: ${({ theme }) => theme.space.medium};
  padding-left: ${({ theme }) => theme.space.xsmall};
  padding-right: ${({ theme }) => theme.space.xsmall};
  &:not(:first-child) {
    border-top: 1px solid ${props => props.theme.border.color.primary};
  }
  &.request-explanation {
    display: flex;
    gap: ${({ theme }) => theme.space.medium};
    .info {
      display: flex;
      flex-direction: column;
      gap: ${({ theme }) => theme.space.xxxsmall};
    }
    .title {
      font-weight: 600;
    }
    .charge {
      color: ${({ theme }) => theme.palette.primary.light};
    }
  }
  &.actions {
    display: flex;
    justify-content: space-between;
  }
`;
const SectionTitleSC = styled(Typography)`
  font-weight: 600;
  font-size: ${({ theme }) => theme.font.size.large};
`;
const SkipperInfoSC = styled.div`
  padding: ${({ theme }) => theme.space.small} 0;
`;
const ImageSC = styled.img`
  width: 100%;
  object-fit: cover;
  border-radius: 44px;
  ${({ theme }) => theme.media.desktop`
    width: 125px;
    height: 125px;
  `}
`;
const BackSC = styled(Link)`
  display: flex;
  align-items: center;
  text-decoration: none;
  &:hover {
    text-decoration: underline;
  }
`;

const BookSkipperPage = () => {
  const { t } = useI18n();
  const router = useRouter();
  const back = useMemo(() => {
    const { id, ...query } = router.query;
    return { pathname: `${ROUTES.PROFILES}/${id}`, query };
  }, [router]);
  const [overview, setOverview] = useState({});
  const [message, setMessage] = useState('');

  const crewHref = `${ROUTES.PROFILES}/${overview?.crew?.id}?${qs.stringify({ from: router.query.from, to: router.query.to })}`;

  useEffect(() => {
    ajaxService.get(Backend.BOOKINGS_OVERVIEW, {
      crew: router.query.id,
      from: router.query.from,
      to: router.query.to,
    })
      .then(res => setOverview(transformBookSkipperOverview(res.data)));
  }, [router.query]);

  const onBook = useCallback(() => {
    ajaxService.post(Backend.BOOKINGS, {
      crew: router.query.id,
      from: router.query.from,
      to: router.query.to,
      guests: router.query.guests,
      message
    })
      .then(res => {
        router.push({
          pathname: res.data.skipPayment ? ROUTES.PAYMENTS_SUCCESS : ROUTES.PAYMENTS_BANK,
          query: { order: res.data.order }
        });
      });
  }, [message, router]);

  return (
    <LayoutDefault>
      <BookSkipperSC>
        <ContentSC>
          <BookSkipperSection title={t('BookSkipperPage.details.title')}>
            <div className={styles.detailItem}>
              <span className={styles.detailItemLabel}>Check in:</span>
              <span className={styles.detailItemValue}>{`${format(new Date(router.query.from), 'dd MMMM')} 15:30`}</span>
            </div>
            <div className={styles.detailItem}>
              <span className={styles.detailItemLabel}>Check out:</span>
              <span className={styles.detailItemValue}>{`${format(new Date(router.query.to), 'dd MMMM')} 17:30`}</span>
            </div>
            <div className={styles.detailItem}>
              <span className={styles.detailItemLabel}>Guests:</span>
              <span className={styles.detailItemValue}>{router.query.guests}</span>
            </div>
          </BookSkipperSection>
          <BookSkipperSection title={t('BookSkipperPage.messageSkipper.title')}>
            <p className={styles.messageDescription}>{t('BookSkipperPage.messageSkipper.description')}</p>
            <textarea
              value={message}
              autoComplete="off"
              onChange={(e) => setMessage(e.target.value)}
              placeholder={t('BookSkipperPage.messageSkipper.placeholder')}
              className={styles.messageInput}
            />
          </BookSkipperSection>
          <BookSkipperSection title={t('BookSkipperPage.cancellation.title')}>

          </BookSkipperSection>
          <SectionSC className="request-explanation">
            <EventIcon/>
            <div className="info">
            <span className="title">Your reservation won’t be confirmed until the host accepts your request (within 24 hours).</span>
              <span className="charge">You won’t be charged until then.</span>
            </div>
          </SectionSC>
          <SectionSC className="actions">
            <BackSC href={back}>
              <NavigateBeforeIcon />
              Back
            </BackSC>
            {
              !overview.requireApproval && (
                <Button
                  type="button"
                  color="primary"
                  variant="contained"
                  onClick={onBook}
                >
                  Book
                </Button>
              )
            }
            {
              overview.requireApproval && (
                <Button
                  type="button"
                  color="primary"
                  variant="contained"
                  onClick={onBook}
                >
                  Request to Book
                </Button>
              )
            }
          </SectionSC>
        </ContentSC>
        <aside>
          {
            overview.offer && (
              <OverviewOffer
                from={router.query.from}
                to={router.query.to}
                crew={overview.crew}
                crewHref={crewHref}
                eurocents={overview.offer.eurocents}
                commission={overview.offer.commission}
                vat={overview.offer.vat}
                total={overview.offer.total}
              />
            )
          }
        </aside>
      </BookSkipperSC>
    </LayoutDefault>
  );
};

export default withAuth(BookSkipperPage);
