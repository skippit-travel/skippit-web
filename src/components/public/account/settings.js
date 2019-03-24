import React from 'react';
import EditName from './EditName';
import EditEmail from './EditEmail';
import ChangePassword from './ChangePassword';

import "scss/public/account/settings.scss";

const Settings = props => (
	<>
		<h1>Settings Page</h1>
		<EditName />
		<EditEmail />
		<ChangePassword />
	</>
);

export default React.memo(Settings);