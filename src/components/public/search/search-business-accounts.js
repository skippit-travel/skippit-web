import React, { Component } from 'react';
import { connect } from 'react-redux';
import qs from 'query-string';
import { searchBusinessAccounts } from 'actions/search/search-business-account-actions';
import MiniSearchBusinessAccounts from 'components/public/search/mini-search-business-accounts';
import BusinessAccounts from 'components/business/account/public/business-accounts';

class SearchBusinessAccounts extends Component {

	state = {
		search: []
	};

	componentDidMount() {
		this.loadPage();
	}

	componentDidUpdate(prevProps, prevState, snapshot) {
		if ( prevProps.location.search !== this.props.location.search ) {
			this.loadPage()
		}
	}

	loadPage(page) {
		this.props.searchBusinessAccounts({
			page,
			filters: qs.parse(this.props.location.search),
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
			<>
				<MiniSearchBusinessAccounts history={this.props.history} />
				<BusinessAccounts
					accounts={search}
					currentPage={currentPage}
					totalPages={totalPages}
					loadPage={this.loadPage.bind(this)}/>
			</>
		);
	}
}

export default connect(null, { searchBusinessAccounts })(SearchBusinessAccounts);