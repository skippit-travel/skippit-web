import React, { Component } from 'react';
import { connect } from 'react-redux';
import qs from 'query-string';
import { searchBusinessAccounts } from 'actions/search/search-business-account-actions';
import BusinessAccounts from 'components/business/account/public/business-accounts';

class SearchBusinessAccounts extends Component {

	state = {
		filters: qs.parse(this.props.location.search),
		search: []
	};

	componentDidMount() {
		this.loadPage();
	}

	loadPage(page) {
		this.props.searchBusinessAccounts({
			page,
			filters: this.state.filters,
			success: res => this.setState({
				search: res.data.content,
				currentPage: res.data.pageable.pageNumber,
				totalPages: res.data.totalPages
			})
		});
	}

	render() {
		const { search, currentPage, totalPages } = this.state;
		return (
			<BusinessAccounts
				accounts={search}
				currentPage={currentPage}
				totalPages={totalPages}
				loadPage={this.loadPage.bind(this)}/>
		);
	}
}

export default connect(null, { searchBusinessAccounts })(SearchBusinessAccounts);