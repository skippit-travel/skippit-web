import React, { useMemo, useEffect } from 'react';
import qs from 'query-string';
import { Backend, ajaxService } from 'actions';

const PaymentSuccess = ({location}) => {

    const search = useMemo(() => qs.parse(location.search), [location.search]);

    useEffect(() => {
        ajaxService.put(Backend.PAYMENTS_BOOK, search.order)
            .then();
    }, [search]);

    return (
        <h1>Thanks for choosing our site!</h1>
    )
};

export default PaymentSuccess;