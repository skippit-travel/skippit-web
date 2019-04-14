import React from 'react';
import jwtDecode from 'jsonwebtoken';
import withI18n from 'hoc/with-i18n';
import { useMe } from 'context/me-context';
import { ajaxService, Backend } from 'actions';
import { loginActions } from 'actions/auth';
import EditName from './EditName';
import EditEmail from './EditEmail';
import ChangePassword from './ChangePassword';

import "scss/public/account/settings.scss";

const Settings = ({t}) => {
	const [me, dispatch] = useMe();

	function changeSuccess({access_token, refresh_token}, setEditing) {
		const jwt = jwtDecode.decode(access_token);
		loginActions({access_token, refresh_token});
		dispatch({type:'set', user_name:jwt.user_name, firstName: jwt.firstName, lastName:jwt.lastName, passwordLastChanged: jwt.passwordLastChanged});
		setEditing(false);
	}

	function putName(setEditing) {
		return values => ajaxService.put(Backend.ME_NAME, values)
			.then(res => changeSuccess(res, setEditing));
	}

	function putEmail(setEditing) {
		return values => ajaxService.put(Backend.ME_EMAIL, values)
			.then(res => changeSuccess(res, setEditing));
	}

	function putPassword(setEditing) {
		return values => ajaxService.put(Backend.ME_PASSWORD, values)
			.then(res => changeSuccess(res, setEditing));
	}

	return (
		<>
			<h1>{t('settings.title')}</h1>
			<EditName firstName={me.firstName} lastName={me.lastName} onSubmit={putName}/>
			<EditEmail email={me.email} onSubmit={putEmail}/>
			<ChangePassword lastChanged={me.passwordLastChanged} onSubmit={putPassword}/>
		</>
	);
};

export default React.memo(withI18n(Settings));