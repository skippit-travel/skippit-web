import React, { useState, useEffect, useCallback } from 'react';
import { useRouter } from 'next/router';
import { withAuth } from 'auth';
import { Backend, ajaxService } from 'actions';
import useI18n from 'i18n/useI18n';
import ROUTES from 'utils/vars/routes';
import { transformBookSkipperOverview } from 'utils/transform/book/transform-book-overview';
import Button from 'components/general/button';
import LayoutDefault from 'components/layout/LayoutDefault';
import OverviewOffer from 'components/public/book/overview/OverviewOffer';
import styled from 'styled-components';

const userPlaceholder = '/img/user-placeholder-160.png';

const BookSkipperSC = styled.div`
  display: flex;
  gap: ${({ theme }) => theme.space.medium};
`;
const ContentSC = styled.div`
  flex: 1;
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

const BookSkipperPage = () => {
  const { t } = useI18n();
  const router = useRouter();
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
          <ImageSC
            alt="profile"
            src={account?.userPhoto?.thumbnail ?? userPlaceholder}
          />
          <span>{account.name}</span>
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
        </ContentSC>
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
      </BookSkipperSC>
    </LayoutDefault>
  );
};

export default withAuth(BookSkipperPage);
