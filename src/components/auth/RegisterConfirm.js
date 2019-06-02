import PropTypes from 'prop-types';
import styled from 'styled-components';
import React, { useState, useEffect } from 'react';
import { useMe } from 'context/me-context';
import { ajaxService, Backend } from 'actions';
import { loginActions } from 'actions/auth';

const ConfirmMessage = styled.span`
	color: #FF0000;
`;

const RegisterConfirm = ({token, history}) => {
	const dispatch = useMe()[1];
	const [hasErrors, setHasErrors] = useState(false);
	useEffect(() => {
		ajaxService.put(Backend.REGISTER_CONFIRM, token)
			.then(res => {
				const path = loginActions(res);
				dispatch({type:'load'});
				history.push(path);
			})
			.catch(() => setHasErrors(true));
	}, [dispatch, history, token]);

	return (
		<>
			{
				hasErrors &&
				<div>
					<ConfirmMessage>An error has been occurred when trying to verify your account.</ConfirmMessage>
				</div>
			}
		</>
	);
};

RegisterConfirm.propTypes = {
	token: PropTypes.string.isRequired,
	history: PropTypes.object.isRequired
};

export default RegisterConfirm;