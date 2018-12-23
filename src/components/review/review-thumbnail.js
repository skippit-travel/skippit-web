import React, { PureComponent } from 'react';

export default class ReviewThumbnail extends PureComponent {
	render() {
		if ( !this.props.review ) return null;
		const { user, rating, descr } = this.props.review;
		return (
			<div>
				<label>{user.firstName}&nbsp;{user.lastName}</label>
				<label>{[...Array(rating).keys()].map(() => '*')}</label>
				<p>{descr}</p>
			</div>
		);
	}
}