import React from 'react';
import { Route } from 'react-router-dom';
import PaymentsBookAccount from 'components/public/payments/PaymentsBookAccount';
import BankPage from 'components/public/payments/BankPage';
import PaymentsSuccess from 'components/public/payments/PaymentsSuccess';
import RequestBookSuccess from 'components/public/payments/RequestBookSuccess';

const PaymentsBookPage = () => {
    return (
        <>
            <Route path="/payments/book/account" component={PaymentsBookAccount} />
            <Route path="/payments/bank" component={BankPage} />
            <Route path="/payments/success" component={PaymentsSuccess} />
            <Route path="/payments/request-book-success" component={RequestBookSuccess} />
        </>
    );
};

export default PaymentsBookPage;