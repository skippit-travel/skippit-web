import React from 'react';
import { Paths } from 'utils';
import { Button } from 'components/general/button';

const BankPage = ({history}) => (
    <>
        <h1>Bank</h1>
        <h2>You pay here!</h2>
        <Button type="button" onClick={() => history.push({
            pathname:Paths.PAYMENTS_SUCCESS,
            search:history.location.search
        })}>Pay now</Button>
    </>
);

export default BankPage;
