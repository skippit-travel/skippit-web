import PropTypes from 'prop-types';
import React, { useState, useEffect } from 'react';
import { ajaxService, Backend } from 'actions';
import BusinessAccountPublic from 'components/public/profile/business-account-public';
import { Reviews } from 'components/review';

const BusinessAccountPage = ({match}) => {
	const [account, setAccount] = useState(undefined);
	const [reviews, setReviews] = useState(undefined);
	useEffect(() => {
		const { id } = match.params;
		ajaxService.get(Backend.SEARCH_BUSINESS_ACCOUNTS, id)
			.then(res => setAccount(res));
		ajaxService.get(Backend.REVIEWS, {account:id})
			.then(res => setReviews(res));
	}, []);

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
	);
};

BusinessAccountPage.propTypes = {
	match: PropTypes.object.isRequired
};

export default BusinessAccountPage;