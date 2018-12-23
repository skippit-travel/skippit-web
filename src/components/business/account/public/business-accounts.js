import React, { Component } from 'react';
import { connect } from 'react-redux';
import { searchBusinessAccounts } from 'actions/search/search-business-account-actions';
import BusinessAccountThumbnail from 'components/business/account/public/business-account-thumbnail';

class BusinessAccounts extends Component {

	state = {};

	constructor(props) {
		super(props);
		this.loadPage = this.loadPage.bind(this);
	}

	componentDidMount() {
		this.loadPage();
	}

	loadPage(page) {
		this.props.searchBusinessAccounts({
			page,
			success: res => this.setState({
				accounts: res.data.content,
				currentPage: res.data.pageable.pageNumber,
				totalPages: res.data.totalPages
			})
		});
	};

	render() {
		const { accounts, currentPage, totalPages } = this.state;
		return (
			<div>
				{
					accounts &&
					accounts.map(a => <BusinessAccountThumbnail key={a.id} account={a}/>)
				}
				<div>
					{
						[...Array(totalPages).keys()]
							.map(page => <button key={page} type="button" disabled={currentPage === page} onClick={() => this.loadPage(page)}>{page + 1}</button>)
					}
				</div>
			</div>
		)
	}
}

export default connect(null, { searchBusinessAccounts })(BusinessAccounts);