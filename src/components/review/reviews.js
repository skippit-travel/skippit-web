import React, { PureComponent } from 'react';
import { AuthUtils } from 'utils';
import { ReviewThumbnail, CreateReview } from 'components/review';

export default class Reviews extends PureComponent {
	render() {
		if ( !this.props.reviews ) return null;
		return (
			<div>
				{
					this.props.reviews && this.props.reviews.length > 0 &&
					this.props.reviews.map(r => <ReviewThumbnail key={r.id} review={r}/>)
				}
				{
					AuthUtils.isLoggedIn() && this.props.reviews && this.props.reviews.length === 0 &&
					<span>Be the first to write a review!</span>
				}
				{
					AuthUtils.isLoggedIn() &&
					<CreateReview account={this.props.account} />
				}
			</div>
		)
	}
}