import React, { PureComponent } from 'react';
import { connect } from 'react-redux';
import { fetchCommonsBusinessAccountTypes, fetchCommonsLicences, fetchCommonsLanguages, fetchCommonsCharacters, fetchCommonsWorkingAreas } from 'actions/commons';
import { fetchBusinessAccount, putBusinessAccount } from 'actions/business/business-account-actions';
import BusinessAccountForm from 'components/business/account/form/business-account-form';

class EditProfile extends PureComponent {

	state = {};

	componentDidMount() {
		this.props.fetchCommonsBusinessAccountTypes();
		this.props.fetchCommonsLicences();
		this.props.fetchCommonsLanguages();
		this.props.fetchCommonsCharacters();
		this.props.fetchCommonsWorkingAreas();
		this.props.fetchBusinessAccount(res => this.setState({account: res.data}));
	}

	onSubmit(values, { setSubmitting }) {
		this.props.putBusinessAccount(values);
	};

	render() {
		if ( !this.state.account ) return null;
		const { businessAccountTypes, licences, languages, characters, workingAreas } = this.props;
		return <BusinessAccountForm
			businessAccountTypes={businessAccountTypes}
			licences={licences}
			languages={languages}
			characters={characters}
			workingAreas={workingAreas}
			initialValues={this.state.account}
			onSubmit={this.onSubmit.bind(this)}/>;
	}
}

function mapStateToProps({ businessAccountTypes, licences, languages, characters, workingAreas }) {
	return { businessAccountTypes, licences, languages, characters, workingAreas };
}

export default connect(mapStateToProps, { fetchCommonsBusinessAccountTypes, fetchCommonsLicences, fetchCommonsLanguages, fetchCommonsCharacters, fetchCommonsWorkingAreas, fetchBusinessAccount, putBusinessAccount })(EditProfile);