import React, { useState, useEffect } from 'react';
import withI18n from 'hoc/with-i18n';
import { ajaxService, Backend } from 'actions';
import EditName from './EditName';
import EditEmail from './EditEmail';
import ChangePassword from './ChangePassword';

import "scss/public/account/settings.scss";

const Settings = ({t}) => {
	const [me, setMe] = useState({});
	useEffect(() => {
		async function getMe() {
			const settings = await ajaxService.get(Backend.ME_SETTINGS);
			setMe(settings);
		}
		getMe();
	}, []);

	function putName(values) {
		return ajaxService.put(Backend.ME_NAME, values)
			.then(() => setMe(m => ({...m, firstName: values.firstName, lastName:values.lastName})));
	}

	function putEmail(values) {
		// TODO: on email change we should refresh jwt token cause all request to backend from this point on will be invalid
		return ajaxService.put(Backend.ME_EMAIL, values)
			.then(() => setMe(m => ({...m, email: values.email})));
	}

	function putPassword(values) {
		// TODO: on password change refresh the "Last changed" value, possibly return it from backend
		return ajaxService.put(Backend.ME_PASSWORD, values)
			.then(() => setMe(m => ({...m, passwordLastChanged: values.passwordLastChanged})));
	}

	return (
		<>
			<h1>{t('settings.title')}</h1>
			<EditName firstName={me.firstName} lastName={me.lastName} onSubmit={putName}/>
			<EditEmail email={me.email} onSubmit={putEmail}/>
			<ChangePassword lastChange={me.passwordLastChanged} onSubmit={putPassword}/>
		</>
	);
};

export default React.memo(withI18n(Settings));