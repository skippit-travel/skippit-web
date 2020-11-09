import PropTypes from 'prop-types';
import React from 'react';
import { AuthUtils } from 'utils';
import { ReviewThumbnail, CreateReview } from 'components/review';

const Reviews = ({account, reviews}) => {
	if ( !reviews ) return null;
	return (
		<div>
			{
				reviews && reviews.length > 0 &&
				reviews.map(r => <ReviewThumbnail key={r.id} review={r}/>)
			}
			{
				AuthUtils.isLoggedIn() && reviews && reviews.length === 0 &&
				<span>Be the first to write a review!</span>
			}
			{
				AuthUtils.isLoggedIn() &&
				<CreateReview account={account} />
			}
		</div>
	);
};

Reviews.propTypes = {
	account: PropTypes.number.isRequired,
	reviews: PropTypes.array
};

export default React.memo(Reviews);