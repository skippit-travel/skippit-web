import 'scss/home.scss';
import React, { PureComponent, Fragment } from 'react';
import MiniSearchBusinessAccounts from 'components/public/search/mini-search-business-accounts';

export default class Home extends PureComponent {
	render() {
		return (
			<Fragment>
				<MiniSearchBusinessAccounts history={this.props.history} />
			</Fragment>
		);
	}
}