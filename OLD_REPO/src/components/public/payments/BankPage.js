import React, { useState, useEffect, useCallback } from 'react';
import qs from 'query-string';
// import braintreeClient from 'braintree-web/client';
// import hostedFields from 'braintree-web/hosted-fields';
import DropIn from 'braintree-web-drop-in-react';
import { Backend, ajaxService } from 'actions';
import { Paths } from 'utils';
import { Button } from 'components/general/button';

const BankPage = ({location, history}) => {
    const [clientToken, setClientToken] = useState(undefined);
    const [instance, setInstance] = useState(undefined);

    useEffect(() => {
        ajaxService.get(Backend.BRAINTREE_CLIENT_TOKEN).then(res => setClientToken(res));
    }, [setClientToken]);

    const onBuy = useCallback(() => {
        if ( instance ) {
            // Send the nonce to your server
            instance.requestPaymentMethod()
                .then(({nonce}) => {
                    const { order, requireApproval } = qs.parse(location.search);
                    ajaxService.post(Backend.BRAINTREE_CHECKOUT, {}, {
                        params: {
                            order, nonce,
                            settle: !requireApproval || requireApproval === 'false'
                        }
                    })
                        .then(res => {
                            history.push({
                                pathname:Paths.PAYMENTS_SUCCESS,
                                search:location.search
                            })
                        })
                        .catch(err => {
                            alert("Error bitch!!");
                        });
                });
        }
    }, [instance, location.search, history]);

    if ( !clientToken ) return null;

    return (
        <>
            <DropIn
                options={{
                    authorization: clientToken,
                    card: {
                        cardholderName: {
                            required: true
                        }
                    }
                }}
                onInstance={instance => setInstance(instance)}
            />

            <Button type="button" onClick={onBuy}>Pay now</Button>
        </>
    );
};

export default BankPage;
