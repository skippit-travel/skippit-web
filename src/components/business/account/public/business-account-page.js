import React, { Component } from 'react';
import { connect } from 'react-redux';
import { searchBusinessAccount } from 'actions/search';
import { fetchReviews } from 'actions/review/review-actions';
import BusinessAccountPublic from 'components/business/account/public/business-account-public';
import { Reviews } from 'components/review';

class BusinessAccountPage extends Component {
	state = {};

	componentDidMount() {
		const { id } = this.props.match.params;
		this.props.searchBusinessAccount({id , success: res => this.setState({account: res.data})});
		this.props.fetchReviews(id, res => this.setState({reviews: res.data}));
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

export default connect(null, { searchBusinessAccount, fetchReviews })(BusinessAccountPage);