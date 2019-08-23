import React, { useState, useEffect } from 'react';
import { Switch, Route, Redirect } from 'react-router-dom';
import withAuth from 'hoc/with-auth';
import cloneDeep from 'lodash/cloneDeep';
import { ajaxService, Backend } from 'actions';
import { CommonsUtils } from 'utils';
import BusinessAccountFormBasics from './BusinessAccountFormBasics';
import BusinessAccountFormProfilePhoto from './BusinessAccountFormProfilePhoto';
import BusinessAccountFormCharacteristics from './BusinessAccountFormCharacteristics';
import BusinessAccountFormLicence from './BusinessAccountFormLicence';
import BusinessAccountFormCharacter from './BusinessAccountFormCharacter';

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
	areaGroups: [],
	workingAreas: [],
	licences: [],
	characters: [],
	photos:[]
};

const BusinessAccountFormRouter = ({match}) => {
	const [commons, setCommons] = useState({});
	const [account, setAccount] = useState(initialValuesDefaults);

	useEffect(() => {
		async function fetchData() {
			const res = await ajaxService.batch([
				{call: Backend.COMMONS, method: 'get'},
				{call: Backend.FETCH_BUSINESS_ACCOUNT, method: 'get'}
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
				...cloneDeep(values),
			};
		});
	}

	function updatePhotos(type) {
		return photos => {
			setAccount(acc => {
				const other = acc.photos.filter(p => p.type !== type);
				return {
					...acc,
					photos: [...other, ...photos]
				}
			});
		};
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
					{...props}
				/>
			} />
			<Route path={`${match.path}/photo`} render={props =>
				<BusinessAccountFormProfilePhoto
					initialValues={{
						photos: (account.photos && account.photos.filter(photo => photo.type === CommonsUtils.PhotoTypes.PROFILE)) || []
					}}
					updatePhotos={updatePhotos(CommonsUtils.PhotoTypes.PROFILE)}
					{...props}
				/>
			} />
			<Route path={`${match.path}/characteristics`} render={props =>
				<BusinessAccountFormCharacteristics
					initialValues={{
						id: account.id,
						types: account.types,
						languages: account.languages.map(lang => lang.id),
						areaGroups: account.areaGroups.map(ag => ag.id),
						workingAreas: account.workingAreas.map(wa => wa.id)}}
					languages={commons.languages}
					areaGroups={commons.areaGroups}
					workingAreas={commons.workingAreas}
					updateAccount={updateAccount}
					{...props}
				/>
			} />
			<Route path={`${match.path}/licence`} render={props =>
				<BusinessAccountFormLicence
					initialValues={{
						id: account.id,
						licences: account.licences.map(l => l.id),
						photos: (account.photos && account.photos.filter(photo => photo.type === CommonsUtils.PhotoTypes.LICENCE)) || []
					}}
					licences={commons.licences}
					updateAccount={updateAccount}
					updatePhotos={updatePhotos(CommonsUtils.PhotoTypes.LICENCE)}
					{...props}
				/>
			} />
			<Route path={`${match.path}/character`} render={props =>
				<BusinessAccountFormCharacter
					initialValues={{
						id: account.id,
						characters: account.characters.map(c => c.id)}}
					characters={commons.characters}
					updateAccount={updateAccount}
					{...props}
				/>
			} />
			<Route path={match.path} render={() => <Redirect to={`${match.path}/basics`}/>} />
		</Switch>
	);
};

export default withAuth([CommonsUtils.Roles.BUSINESS])(BusinessAccountFormRouter);