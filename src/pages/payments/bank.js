import { useState, useEffect, useCallback } from 'react';
import dynamic from 'next/dynamic';
import { useRouter } from 'next/router';
// import braintreeClient from 'braintree-web/client';
// import hostedFields from 'braintree-web/hosted-fields';
// import DropIn from 'braintree-web-drop-in-react';
import { Backend, ajaxService } from 'actions';
import ROUTES from 'utils/vars/routes';
import Button from 'components/general/button';
import LayoutDefault from 'components/layout/LayoutDefault';

const DropIn = dynamic(import('braintree-web-drop-in-react'), { ssr: false });

const BankPage = () => {
  const router = useRouter();
  const [clientToken, setClientToken] = useState(undefined);
  const [instance, setInstance] = useState(undefined);

  useEffect(() => {
    // TODO: Fetch the requiredApproval from backend instead of getting it from url params
    ajaxService.get(Backend.BRAINTREE_CLIENT_TOKEN).then(res => setClientToken(res.data));
  }, [setClientToken]);

  const onBuy = useCallback(() => {
    if (instance) {
      // Send the nonce to your server
      instance.requestPaymentMethod()
        .then(({ nonce }) => {
          const { bookingId, requireApproval } = router.query;
          ajaxService.post(Backend.BRAINTREE_CHECKOUT, {}, {
            params: {
              bookingId,
              nonce,
              settle: !requireApproval || requireApproval === 'false',
            },
          })
            .then(res => router.push({
              pathname: ROUTES.BOOK_SUCCESS,
              query: router.query,
            }))
            .catch(err => alert('Error bitch!!'));
        });
    }
  }, [instance, router]);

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
