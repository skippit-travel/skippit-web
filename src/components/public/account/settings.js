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
		return ajaxService.put(Backend.ME_PASSWORD, values)
			.then(res => setMe(m => ({...m, passwordLastChanged: res.passwordLastChanged})));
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