import useSWR from 'swr';
import { useState } from 'react';
import dynamic from 'next/dynamic';
import { useRouter } from 'next/router';
import api from 'actions/api';
import { paths } from 'actions/paths';
import ROUTES from 'utils/vars/routes';
import Button from '@mui/material/Button';
import LayoutDefault from 'components/layout/layout-default';

type DropinInstance = { requestPaymentMethod: () => Promise<{ nonce: string }> };

const DropIn = dynamic(import('braintree-web-drop-in-react'), { ssr: false });

const BankPage = () => {
  const router = useRouter();
  const { data: clientToken } = useSWR<string>(paths.braintreeClientToken);
  const [instance, setInstance] = useState<DropinInstance>();

  const onBuy = () => {
    if (instance) {
      instance.requestPaymentMethod()
        .then(({ nonce }) => {
          const { bookingId, requireApproval } = router.query;
          api.post(paths.braintreeCheckout, {}, {
            params: {
              bookingId,
              nonce,
              settle: !requireApproval || requireApproval === 'false',
            },
          })
            .then(() => router.push({
              pathname: ROUTES.BOOK_SUCCESS,
              query: router.query,
            }))
            .catch(() => alert('Error bitch!!'));
        });
    }
  };

  if (!clientToken) return null;
  return (
    <LayoutDefault>
      <DropIn
        options={{
          authorization: clientToken,
          card: {
            cardholderName: {
              required: true,
            },
          },
        }}
        onInstance={inst => setInstance(inst)}
      />
      <Button
        type="button"
        color="primary"
        variant="contained"
        onClick={onBuy}
      >
        Pay now
      </Button>
    </LayoutDefault>
  );
};

export default BankPage;
