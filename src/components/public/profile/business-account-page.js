import React, { Component } from 'react';
import { ajaxService, Backend } from 'actions';
import BusinessAccountPublic from 'components/public/profile/business-account-public';
import { Reviews } from 'components/review';

class BusinessAccountPage extends Component {
	state = {};

	componentDidMount() {
		const { id } = this.props.match.params;
		ajaxService.get(Backend.SEARCH_BUSINESS_ACCOUNTS, id)
			.then(res => this.setState({account: res}));
		ajaxService.get(Backend.REVIEWS, {account:id})
			.then(res => this.setState({reviews: res}));
	}

	render() {
		const { account, reviews } = this.state;
		return (
			<div>
				{
					account &&
					<BusinessAccountPublic account={account} />
				}
				{
					account && reviews &&
					<Reviews account={account.id} reviews={reviews} />
				}
			</div>
		)
	}
}

export default BusinessAccountPage;