import React, { useState, useEffect } from 'react';
import { Switch, Route, Redirect } from 'react-router-dom';
import cloneDeep from 'lodash/cloneDeep';
import { ajaxService, Backend } from 'actions';
import BusinessAccountFormBasics from 'components/business/account/form/business-account-form-basics';
import BusinessAccountFormProfilePhoto from 'components/business/account/form/business-account-form-profile-photo';
import BusinessAccountFormCharacteristics from 'components/business/account/form/business-account-form-characteristics';
import BusinessAccountFormLicence from 'components/business/account/form/business-account-form-licence';
import BusinessAccountFormCharacter from 'components/business/account/form/business-account-form-character';

import "scss/business/account/form/business-account-form.scss";

const initialValuesDefaults = {
	id: undefined,
	status: undefined,
	firstName: '',
	lastName: '',
	bio: '',
	phone: '',
	birthday: null,
	types: [],
	languages: [],
	workingAreas: [],
	licences: [],
	characters: []
};

const BusinessAccountFormRouter = ({match}) => {
	const [ commons, setCommons ] = useState({});
	const [ account, setAccount ] = useState(initialValuesDefaults);

	useEffect(() => {
		async function fetchData() {
			const res = await ajaxService.batch([
				{call: Backend.COMMONS, method:'get'},
				{call: Backend.FETCH_BUSINESS_ACCOUNT, method:'get'}
			]);
			setCommons(res[Backend.COMMONS.code]);
			updateAccount(res[Backend.FETCH_BUSINESS_ACCOUNT.code]);
		}
		fetchData();
	}, []);

	function updateAccount(values) {
		setAccount(acc => {
			return {
				...cloneDeep(acc),
				...cloneDeep(values)
			};
		});
	}

	return (
		<Switch>
			<Route path={`${match.path}/basics`} render={props =>
				<BusinessAccountFormBasics
					initialValues={{
						id: account.id,
						firstName: account.firstName,
						lastName: account.lastName,
						bio: account.bio,
						phone: account.phone,
						birthday: account.birthday}}
					updateAccount={updateAccount}
					{...props} />} />
			<Route path={`${match.path}/photo`} component={BusinessAccountFormProfilePhoto} />
			<Route path={`${match.path}/characteristics`} render={props =>
				<BusinessAccountFormCharacteristics
					initialValues={{
						id: account.id,
						types: account.types,
						languages: account.languages,
						workingAreas: account.workingAreas}}
					languages={commons.languages}
					workingAreas={commons.workingAreas}
					updateAccount={updateAccount}
					{...props} />} />
			<Route path={`${match.path}/licence`} render={props =>
				<BusinessAccountFormLicence
					initialValues={{
						id: account.id,
						licences: account.licences}}
					licences={commons.licences}
					updateAccount={updateAccount}
					{...props}/>} />
			<Route path={`${match.path}/character`} render={props =>
				<BusinessAccountFormCharacter
					initialValues={{
						id: account.id,
						characters: account.characters}}
					characters={commons.characters}
					updateAccount={updateAccount}
					{...props}/>} />
			<Route path={match.path} render={props => <Redirect to={`${match.path}/basics`}/>} />
		</Switch>
	);
};

export default React.memo(BusinessAccountFormRouter);