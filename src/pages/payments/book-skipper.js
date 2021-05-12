import { useState, useEffect, useCallback } from 'react';
import { useRouter } from 'next/router';
import { withAuth } from 'auth';
import { Backend, ajaxService } from 'actions';
import ROUTES from 'utils/vars/routes';
import Chip from '@material-ui/core/Chip';
import Button from 'components/general/button';
import LayoutDefault from 'components/layout/LayoutDefault';

const BookSkipperPage = () => {
  const router = useRouter();
  const [account, setAccount] = useState({});

  useEffect(() => {
    ajaxService.get(Backend.PAYMENTS_BOOK, {
      account: router.query.id,
      from: router.query.from,
      to: router.query.to,
    })
      .then(res => setAccount(res.data));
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
      <div>
        <span>{account.name}</span>
        {
          account.types?.map(t => <Chip key={t} label={t} />)
        }
        <span>
          &euro;
          {account.eurocents / 100}
        </span>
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
      </div>
    </LayoutDefault>
  );
};

export default withAuth(BookSkipperPage);
