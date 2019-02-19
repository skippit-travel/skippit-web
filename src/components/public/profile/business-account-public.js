import React, { PureComponent } from 'react';
import { withRouter } from 'react-router-dom';
import Chip from '@material-ui/core/Chip';
import Button from 'components/general/button';

import "scss/public/profile/business-account-public.scss";

export class BusinessAccountPublic extends PureComponent {
	render() {
		if ( !this.props.account ) return null;
		const { firstName, lastName, bio, phone, birthday, types, licences, languages, characters, workingAreas } = this.props.account;
		return (
			<div className="profile-public">
				<div className="profile-public__photo">
					<img alt="profile" src="https://picsum.photos/300?random" />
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
					<Button type="type" onClick={() => this.props.history.push(`${this.props.match.url}/book`)}>Book</Button>
				</div>
				<p className="profile-public__bio">
					{bio && <label>{bio}</label>}
				</p>
			</div>
		);
	}
}

export default withRouter(BusinessAccountPublic)