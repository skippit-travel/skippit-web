import React, { useState, useMemo, useEffect, useCallback } from 'react';
import qs from 'query-string';
import { CommonsUtils, Paths } from 'utils';
import { Backend, ajaxService } from 'actions';
import { withAuth } from 'hoc';
import Chip from '@material-ui/core/Chip';
import { Button } from 'components/general/button';

const PaymentsBookAccount = ({history, location}) => {
    const [account, setAccount] = useState({});
    const search = useMemo(() => qs.parse(location.search), [location.search]);
    useEffect(() => {
        ajaxService.get(Backend.PAYMENTS_BOOK, {
            account: search.account,
            from: search.from,
            to: search.to
        })
        .then(res => setAccount(res));
    }, [search]);

    const onBook = useCallback(() => {
        ajaxService.post(Backend.PAYMENTS_BOOK, {
            account: {id:search.account},
            from: search.from,
            to: search.to,
            eurocents:account.eurocents,
        })
        .then(res => {
            const q = {order:res.id};
            if ( account.requireApproval ) {
                q.requireApproval = true;
            }
            history.push({pathname: Paths.PAYMENTS_BANK, search:qs.stringify(q)});
        })
    }, [search, account, history]);

    return (
        <div>
            <label>{account.firstName} {account.lastName}</label>
            {
                account.types &&
                account.types.map(t => <Chip key={t} label={t} />)
            }
            <span>{account.eurocents}</span>
            {
                !account.requireApproval &&
                <Button type="button" onClick={onBook}>Book</Button>
            }
            {
                account.requireApproval &&
                <Button type="button" onClick={onBook}>Request to Book</Button>
            }
        </div>
    );
};

export default withAuth([CommonsUtils.Roles.USER])(PaymentsBookAccount);