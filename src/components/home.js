import 'scss/home.scss';
import React, { PureComponent, Fragment } from 'react';
import MiniSearchBusinessAccounts from 'components/public/search/MiniSearchBusinessAccounts';

export default class Home extends PureComponent {
	render() {
		return (
			<Fragment>
				<MiniSearchBusinessAccounts {...this.props} />
			</Fragment>
		);
	}
}