import React, { PureComponent } from 'react';
import { connect } from 'react-redux';
import { AuthUtils } from 'utils';
import { fetchCommonsBusinessAccountTypes, fetchCommonsLicences, fetchCommonsLanguages, fetchCommonsCharacters, fetchCommonsWorkingAreas } from 'actions/commons';
import { postBusinessAccount } from 'actions/business/business-account-actions';
import BusinessAccountForm from 'components/business/account/form/business-account-form';

class CompleteProfile extends PureComponent {

	shouldShow = AuthUtils.isBusiness() && !AuthUtils.isAccountComplete();

	componentDidMount() {
		if ( !this.shouldShow ) {
			this.props.history.push("/");
			return;
		}
		this.props.fetchCommonsBusinessAccountTypes();
		this.props.fetchCommonsLicences();
		this.props.fetchCommonsLanguages();
		this.props.fetchCommonsCharacters();
		this.props.fetchCommonsWorkingAreas();
	}

	onSubmit(values, { setSubmitting }) {
		this.props.postBusinessAccount(values, () => this.props.history.push('/'));
	};

	render() {
		if ( !this.shouldShow ) return null;
		const { businessAccountTypes, licences, languages, characters, workingAreas } = this.props;
		return <BusinessAccountForm
			businessAccountTypes={businessAccountTypes}
			licences={licences}
			languages={languages}
			characters={characters}
			workingAreas={workingAreas}
			onSubmit={this.onSubmit.bind(this)}/>;
	}
}

function mapStateToProps({ accountComplete, businessAccountTypes, licences, languages, characters, workingAreas }) {
	return { accountComplete, businessAccountTypes, licences, languages, characters, workingAreas };
}

export default connect(mapStateToProps, { fetchCommonsBusinessAccountTypes, fetchCommonsLicences, fetchCommonsLanguages, fetchCommonsCharacters, fetchCommonsWorkingAreas, postBusinessAccount })(CompleteProfile);