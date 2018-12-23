import 'scss/home.scss';
import React, { PureComponent, Fragment } from 'react';
import BusinessAccounts from 'components/business/account/public/business-accounts';

export default class Home extends PureComponent {
	render() {
		return (
			<Fragment>
				<BusinessAccounts />
			</Fragment>
		);
	}
}