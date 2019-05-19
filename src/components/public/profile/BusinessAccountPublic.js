import React, { useCallback, useMemo } from 'react';
import { withRouter } from 'react-router-dom';
import {CommonsUtils, FileUtils} from 'utils';
import qs from 'query-string';
import Chip from '@material-ui/core/Chip';
import Button from 'components/general/button';

import "scss/public/profile/business-account-public.scss";

const BusinessAccountPublic = ({account, history, location, match}) => {
	const { firstName, lastName, bio, phone, birthday, types, licences, languages, characters, workingAreas } = account;
	const onBook = useCallback(() => {
		const params = qs.parse(location.search);
		const search = qs.stringify({ date: params.date, days: params.days });
		history.push({ pathname: `${match.url}/book`, search});
	}, [history, match, location.search]);

	const photo = useMemo(() =>
		account &&
		account.photos &&
		account.photos.length > 0 &&
		account.photos
			.filter(p => p.type === CommonsUtils.PhotoTypes.PROFILE)
	, [account]);

	if ( !account ) return null;
	return (
		<div className="profile-public">
			<div className="profile-public__photo">
				{
					photo && photo.length > 0 &&
					<img alt="profile" src={FileUtils.getImageUrl(photo[0].filename, FileUtils.SIZE_SMALL)}/>
				}
			</div>
			<div className="profile-public__info">
				<label className="profile-public__info--item">{firstName && lastName && `${firstName} ${lastName}`}</label>
				<div className="profile-public__info--item">
					{
						types &&
						types.map(t => <Chip key={t} label={t} className="profile-public__chips--chip" />)
					}
				</div>
				{phone && <label className="profile-public__info--item">{phone}</label>}
				{birthday && <label className="profile-public__info--item">{birthday}</label>}
				{
					licences &&
					<ul className="profile-public__info--item">{licences.map(l => <li key={l.id}>{l.descr}</li>)}</ul>
				}
				{
					languages &&
					<ul className="profile-public__info--item">{languages.map(l => <li key={l.id}>{l.descr}</li>)}</ul>
				}
				{
					characters &&
					<ul className="profile-public__info--item">{characters.map(c => <li key={c.id}>{c.descr}</li>)}</ul>
				}
				{
					workingAreas &&
					<ul className="profile-public__info--item">{workingAreas.map(wa => <li key={wa.id}>{wa.descr}</li>)}</ul>
				}
			</div>
			<div className="profile-public__book">
				<Button type="type" onClick={onBook}>Book</Button>
			</div>
			<p className="profile-public__bio">
				{bio && <label>{bio}</label>}
			</p>
		</div>
	);
};

export default withRouter(BusinessAccountPublic)