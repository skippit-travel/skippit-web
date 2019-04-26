import React, { useState, useEffect } from 'react';
import { useMe } from 'context/me-context';
import { ajaxService, Backend } from 'actions';
import { loginActions } from 'actions/auth';

import 'scss/auth/register-confirm.scss';

const RegisterConfirm = ({match, history}) => {
	const dispatch = useMe()[1];
	const [hasErrors, setHasErrors] = useState(false);
	useEffect(() => {
		ajaxService.put(Backend.REGISTER_CONFIRM, match.params.token)
			.then(res => {
				const path = loginActions(res);
				dispatch({type:'load'});
				history.push(path);
			})
			.catch(() => setHasErrors(true));
	}, [dispatch, history, match.params.token]);

	return (
		<>
			{
				hasErrors &&
				<div className="register-confirm"><span>An error has been occurred when trying to verify your account.</span></div>
			}
		</>
	);
};

export default RegisterConfirm;