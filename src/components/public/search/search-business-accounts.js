import React, { Component } from 'react';
import { connect } from 'react-redux';
import uuid from 'uuid/v1';
import qs from 'query-string';
import { searchBusinessAccounts } from 'actions/search/search-business-account-actions';
import DataGrid from 'components/general/data-grid';
import MiniSearchBusinessAccounts from 'components/public/search/mini-search-business-accounts';
import BusinessAccountThumbnail from 'components/public/profile/business-account-thumbnail';

class SearchBusinessAccounts extends Component {

	state = {
		uuid: uuid(), // change uuid to force remount of data grid when changing filters and re-searching
		search: []
	};

	componentDidMount() {
		const search = this.loadPage();
		search();
	}

	componentDidUpdate(prevProps, prevState, snapshot) {
		if ( prevProps.location.search !== this.props.location.search ) {
			const search = this.loadPage(uuid());
			search();
		}
	}

	loadPage = uuid => page => {
		this.props.searchBusinessAccounts({
			page,
			filters: qs.parse(this.props.location.search),
			success: res => this.setState(state => ({
				uuid: uuid || state.uuid,
				search: res.data.content,
				currentPage: res.data.pageable.pageNumber,
				totalPages: res.data.totalPages,
				totalItems: res.data.totalElements
			}))
		});
	};

	render() {
		const { search, totalItems } = this.state;
		return (
			<>
				<MiniSearchBusinessAccounts history={this.props.history} />
				<DataGrid
					key={this.state.uuid}
					data={search}
					totalItems={totalItems}
					loadPage={this.loadPage()}
					render={item => <BusinessAccountThumbnail account={item}/>}/>
			</>
		);
	}
}

export default connect(null, { searchBusinessAccounts })(SearchBusinessAccounts);