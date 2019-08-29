import React, { useState, useEffect, useCallback } from 'react';
import { Backend, ajaxService } from 'actions';
import braintreeClient from 'braintree-web/client';
import hostedFields from 'braintree-web/hosted-fields';
import DropIn from 'braintree-web-drop-in-react';
import { Paths } from 'utils';
import { Button } from 'components/general/button';
import {setIn} from "formik";

const BankPage = ({history}) => {
    const [clientToken, setClientToken] = useState(undefined);
    const [instance, setInstance] = useState(undefined);

    useEffect(() => {
        ajaxService.get(Backend.BRAINTREE_CLIENT_TOKEN).then(res => setClientToken(res));
    }, [setClientToken]);

    const onBuy = useCallback(() => {
        if ( instance ) {
            // Send the nonce to your server
            instance.requestPaymentMethod()
                .then(res => {
                    fetch(`server.test/purchase/${res.nonce}`);
                });

            // history.push({
            //     pathname:Paths.PAYMENTS_SUCCESS,
            //     search:history.location.search
            // })
        }
    }, [instance]);

    if ( !clientToken ) return null;

    return (
        <>
            <h1>Bank</h1>
            <h2>You pay here!</h2>

            <DropIn
                options={{ authorization: clientToken }}
                onInstance={instance => setInstance(instance)}
            />

            <Button type="button" onClick={onBuy}>Pay now</Button>
        </>
    );
};

export default BankPage;
