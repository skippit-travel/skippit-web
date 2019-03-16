import React, { PureComponent } from 'react';
import { connect } from 'react-redux';
import { AuthUtils, BusinessAccountTypes } from 'utils';
import { fetchCommonsLicences, fetchCommonsLanguages, fetchCommonsCharacters, fetchCommonsWorkingAreas } from 'actions/commons';
import { postBusinessAccount } from 'actions/business/business-account-actions';
import BusinessAccountForm from 'components/business/account/form/business-account-form';

class CompleteProfile extends PureComponent {

	shouldShow = AuthUtils.isBusiness() && !AuthUtils.isAccountComplete();

	componentDidMount() {
		if ( !this.shouldShow ) {
			this.props.history.push("/");
			return;
		}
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
		const { licences, languages, characters, workingAreas } = this.props;
		return <BusinessAccountForm
			businessAccountTypes={BusinessAccountTypes}
			licences={licences}
			languages={languages}
			characters={characters}
			workingAreas={workingAreas}
			onSubmit={this.onSubmit.bind(this)}/>;
	}
}

function mapStateToProps({ accountComplete, licences, languages, characters, workingAreas }) {
	return { accountComplete, licences, languages, characters, workingAreas };
}

export default connect(mapStateToProps, { fetchCommonsLicences, fetchCommonsLanguages, fetchCommonsCharacters, fetchCommonsWorkingAreas, postBusinessAccount })(CompleteProfile);