import React, { PureComponent } from 'react';
import { connect } from 'react-redux';
import { BusinessAccountTypes } from 'utils';
import { ajaxService, Backend } from 'actions';
import { fetchCommonsLicences, fetchCommonsLanguages, fetchCommonsCharacters, fetchCommonsWorkingAreas } from 'actions/commons';
import { fetchBusinessAccount, putBusinessAccount } from 'actions/business/business-account-actions';
import BusinessAccountForm from 'components/business/account/form/business-account-form';

class EditProfile extends PureComponent {

	state = {};

	async componentDidMount() {
		this.props.fetchCommonsLicences();
		this.props.fetchCommonsLanguages();
		this.props.fetchCommonsCharacters();
		this.props.fetchCommonsWorkingAreas();
		this.props.fetchBusinessAccount(res => this.setState({account: res.data}));


		const res = await ajaxService.batch([
			{call: Backend.LICENCES, method:'get'},
			{call: Backend.LANGUAGES, method:'get'},
			{call: Backend.CHARACTERS, method:'get'},
			{call: Backend.WORKING_AREAS, method:'get'}
		]);
		console.log(res);
	}

	onSubmit(values, { setSubmitting }) {
		this.props.putBusinessAccount(values);
	};

	render() {
		if ( !this.state.account ) return null;
		const { licences, languages, characters, workingAreas } = this.props;
		return <BusinessAccountForm
			businessAccountTypes={BusinessAccountTypes}
			licences={licences}
			languages={languages}
			characters={characters}
			workingAreas={workingAreas}
			initialValues={this.state.account}
			onSubmit={this.onSubmit.bind(this)}/>;
	}
}

function mapStateToProps({ licences, languages, characters, workingAreas }) {
	return { licences, languages, characters, workingAreas };
}

export default connect(mapStateToProps, { fetchCommonsLicences, fetchCommonsLanguages, fetchCommonsCharacters, fetchCommonsWorkingAreas, fetchBusinessAccount, putBusinessAccount })(EditProfile);