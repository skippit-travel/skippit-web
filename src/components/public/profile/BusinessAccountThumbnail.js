import React, { PureComponent } from 'react';
import { Link } from 'react-router-dom';
import { CommonsUtils, FileUtils } from 'utils';
import qs from 'query-string';
import Chip from '@material-ui/core/Chip';

import "scss/public/profile/business-account-thumbnail.scss";

export default class BusinessAccountThumbnail extends PureComponent {
	render() {
		const { account, location } = this.props;
		const { id, firstName, lastName, types } = account;

		const params = qs.parse(location.search);
		const search = qs.stringify({ date: params.date, days: params.days });

		const photo =
                account &&
                account.photos &&
                account.photos.length > 0 &&
                account.photos
                    .filter(p => p.type === CommonsUtils.PhotoTypes.PROFILE);

		return (
			<Link className="profile-thumbnail" to={{pathname: `/a/${id}`, search}}>
				<div className="profile-thumbnail__photo">
                    {
                        photo && photo.length > 0 &&
                        <img alt="profile" src={FileUtils.getImageUrl(photo[0].filename, FileUtils.SIZE_THUMBNAIL)}/>
                    }
				</div>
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