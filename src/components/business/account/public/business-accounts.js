import React, { PureComponent } from 'react';
import BusinessAccountThumbnail from 'components/business/account/public/business-account-thumbnail';

class BusinessAccounts extends PureComponent {
	render() {
		const { accounts, currentPage, totalPages, loadPage } = this.props;
		return (
			<div>
				{
					accounts &&
					accounts.map(a => <BusinessAccountThumbnail key={a.id} account={a}/>)
				}
				<div>
					{
						[...Array(totalPages).keys()]
							.map(page => <button key={page} type="button" disabled={currentPage === page} onClick={() => loadPage(page)}>{page + 1}</button>)
					}
				</div>
			</div>
		);
	}
}

export default BusinessAccounts;