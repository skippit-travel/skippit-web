import React, { PureComponent } from 'react';
import { Link } from 'react-router-dom';
import Chip from '@material-ui/core/Chip';

import "scss/public/profile/business-account-thumbnail.scss";

export default class BusinessAccountThumbnail extends PureComponent {
	render() {
		const { id, firstName, lastName, types } = this.props.account;
		return (
			<Link className="profile-thumbnail" to={`/a/${id}`}>
				<img alt="profile" src="https://picsum.photos/200?random" />
				<div className="profile-thumbnail__info">
					{
						firstName && lastName &&
						<h3>{firstName}&nbsp;{lastName}</h3>
					}
					{
						(!firstName || !lastName) &&
						<h3>Unknown</h3>
					}
					<div className="profile-thumbnail__info--chips">
						{
							types && types.map(t => <Chip key={t} label={t} className="profile-thumbnail__info--chip" style={{cursor:'pointer'}}/>)
						}
					</div>
				</div>
			</Link>
		);
	}
}