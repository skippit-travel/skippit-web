import 'scss/home.scss';
import React, { PureComponent, Fragment } from 'react';
import BusinessAccounts from 'components/home/business-accounts';

export default class Home extends PureComponent {
	render() {
		return (
			<Fragment>
				<h1>Home</h1>
				<BusinessAccounts />
			</Fragment>
		);
	}
}