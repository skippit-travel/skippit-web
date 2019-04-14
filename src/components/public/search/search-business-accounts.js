import React, { Component } from 'react';
import uuid from 'uuid/v1';
import qs from 'query-string';
import { ajaxService, Backend } from 'actions';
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
		const filters = qs.parse(this.props.location.search);
		const params = {...filters, page: page || ''};
		ajaxService.get(Backend.SEARCH_BUSINESS_ACCOUNTS, `?${qs.stringify(params)}`)
			.then(res => this.setState(state => ({
				uuid: uuid || state.uuid,
				search: res.content,
				currentPage: res.pageable.pageNumber,
				totalPages: res.totalPages,
				totalItems: res.totalElements
			})));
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

export default SearchBusinessAccounts;