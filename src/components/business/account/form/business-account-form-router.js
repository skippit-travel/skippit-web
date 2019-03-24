import React from 'react';
import { Switch, Route, Redirect } from 'react-router-dom';
import BusinessAccountFormBasics from 'components/business/account/form/business-account-form-basics';
import BusinessAccountFormProfilePhoto from 'components/business/account/form/business-account-form-profile-photo';
import BusinessAccountFormCharacteristics from 'components/business/account/form/business-account-form-characteristics';
import BusinessAccountFormLicence from 'components/business/account/form/business-account-form-licence';
import BusinessAccountFormCharacter from 'components/business/account/form/business-account-form-character';

import "scss/business/account/form/business-account-form.scss";

const BusinessAccountFormRouter = ({match}) => (
	<Switch>
		<Route path={`${match.path}/basics`} component={BusinessAccountFormBasics} />
		<Route path={`${match.path}/photo`} component={BusinessAccountFormProfilePhoto} />
		<Route path={`${match.path}/characteristics`} component={BusinessAccountFormCharacteristics} />
		<Route path={`${match.path}/licence`} component={BusinessAccountFormLicence} />
		<Route path={`${match.path}/character`} component={BusinessAccountFormCharacter} />
		<Route path={match.path} render={props => <Redirect to={`${match.path}/basics`}/>} />
	</Switch>
);

export default React.memo(BusinessAccountFormRouter);