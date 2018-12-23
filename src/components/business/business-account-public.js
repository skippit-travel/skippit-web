import React, { PureComponent } from 'react';
import { connect } from 'react-redux';
import { searchBusinessAccountActions } from 'actions/search';

class BusinessAccountPublic extends PureComponent {

	state = {};

	componentDidMount() {
		const { id } = this.props.match.params;
		this.props.searchBusinessAccount({id , success: res => this.setState({account: res.data})});
	}

	render() {
		if ( !this.state.account ) return null;

		const { firstName, lastName, bio, phone, birthday, types, licences, languages, characters, workingAreas } = this.state.account;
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

export default connect(null, { searchBusinessAccount: searchBusinessAccountActions })(BusinessAccountPublic);