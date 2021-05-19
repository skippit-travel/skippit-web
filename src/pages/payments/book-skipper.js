import { useMemo, useState, useEffect, useCallback } from 'react';
import { useRouter } from 'next/router';
import { withAuth } from 'auth';
import { Backend, ajaxService } from 'actions';
import useI18n from 'i18n/useI18n';
import ROUTES from 'utils/vars/routes';
import { transformBookSkipperOverview } from 'utils/transform/book/transform-book-overview';
import EventIcon from '@material-ui/icons/Event';
import BackIcon from '@material-ui/icons/NavigateBefore';
import Button from 'components/general/button';
import LayoutDefault from 'components/layout/LayoutDefault';
import Link from 'components/general/link/Link';
import Typography from 'components/general/typography/Typography';
import OverviewOffer from 'components/public/book/overview/OverviewOffer';
import styled from 'styled-components';

const userPlaceholder = '/img/user-placeholder-160.png';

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
  border-top: 1px solid ${props => props.theme.border.color.primary};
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
  ${({ theme }) => theme.breakpoints.desktop`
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
  const [account, setAccount] = useState({});

  useEffect(() => {
    ajaxService.get(Backend.PAYMENTS_BOOK, {
      account: router.query.id,
      from: router.query.from,
      to: router.query.to,
    })
      .then(res => setAccount(transformBookSkipperOverview(res.data)));
  }, [router.query]);

  const onBook = useCallback(() => {
    ajaxService.post(Backend.PAYMENTS_BOOK, {
      account: { id: router.query.id },
      from: router.query.from,
      to: router.query.to,
      eurocents: account.eurocents,
    })
      .then(res => {
        const query = { order: res.id };
        if (account.requireApproval) {
          query.requireApproval = true;
        }
        router.push({ pathname: ROUTES.PAYMENTS_BANK, query });
      });
  }, [router.query, account]);

  return (
    <LayoutDefault>
      <BookSkipperSC>
        <ContentSC>
          <SkipperSC>
            <ImageSC
              alt="profile"
              src={account?.userPhoto?.thumbnail ?? userPlaceholder}
            />
            <SkipperInfoSC>
              <span>{account.name}</span>
            </SkipperInfoSC>
          </SkipperSC>
          <SectionSC>
            <SectionTitleSC variant="h3">
              Cancellation policy
            </SectionTitleSC>
          </SectionSC>
          <SectionSC className="request-explanation">
            <EventIcon />
            <div className="info">
              <span className="title">Your reservation won’t be confirmed until the host accepts your request (within 24 hours).</span>
              <span className="charge">You won’t be charged until then.</span>
            </div>
          </SectionSC>
          <SectionSC section="actions" className="actions">
            <BackSC href={back}>
              <BackIcon />
              Back
            </BackSC>
            {
              !account.requireApproval && (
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
              account.requireApproval && (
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
            account.offer && (
              <OverviewOffer
                from={router.query.from}
                to={router.query.to}
                eurocents={account.offer.eurocents}
                commission={account.offer.commission}
                vat={account.offer.vat}
                total={account.offer.total}
                t={t}
              />
            )
          }
        </aside>
      </BookSkipperSC>
    </LayoutDefault>
  );
};

export default withAuth(BookSkipperPage);
