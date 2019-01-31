import React, { PureComponent } from 'react';

export default class BusinessAccountPublic extends PureComponent {
	render() {
		if ( !this.props.account ) return null;
		const { firstName, lastName, bio, phone, birthday, types, licences, languages, characters, workingAreas } = this.props.account;
		// TODO: licences, languages, characters, workingAreas are not being properly fetched (only the ids are being fetched)
		return (
			<div>
				{firstName && lastName && <label>{firstName}&nbsp;{lastName}</label>}
				{bio && <label>{bio}</label>}
				{phone && <label>{phone}</label>}
				{birthday && <label>{birthday}</label>}
				{types && types.map(t => <label key={t}>{t}</label>)}
				{licences && licences.map(l => <label key={l.id}>{l.descr}</label>)}
				{languages && languages.map(l => <label key={l.id}>{l.descr}</label>)}
				{characters && characters.map(c => <label key={c.id}>{c.descr}</label>)}
				{workingAreas && workingAreas.map(wa => <label key={wa.id}>{wa.descr}</label>)}
			</div>
		);
	}
}