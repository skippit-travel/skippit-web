import React from 'react';
import { Route } from 'react-router-dom';
import PaymentsBookAccount from 'components/public/payments/PaymentsBookAccount';
import BankPage from 'components/public/payments/BankPage';
import PaymentsSuccess from 'components/public/payments/PaymentsSuccess';

const PaymentsBookPage = ({match}) => {
    return (
        <>
            <Route path="/payments/book/account" component={PaymentsBookAccount} />
            <Route path="/payments/bank" component={BankPage} />
            <Route path="/payments/success" component={PaymentsSuccess} />
        </>
    );
};

export default PaymentsBookPage;