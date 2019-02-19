import React from 'react';
import { Switch, Route, Redirect } from 'react-router-dom';
import BusinessAccountFormBasics from 'components/business/account/form/business-account-form-basics';
import BusinessAccountFormProfilePhoto from 'components/business/account/form/business-account-form-profile-photo';
import BusinessAccountFormLicence from 'components/business/account/form/business-account-form-licence';

const BusinessAccountFormRouter = ({match}) => (
	<Switch>
		<Route path={`${match.path}/basics`} component={BusinessAccountFormBasics} />
		<Route path={`${match.path}/profile-photo`} component={BusinessAccountFormProfilePhoto} />
		<Route path={`${match.path}/licence`} component={BusinessAccountFormLicence} />
		<Route path={match.path} render={props => <Redirect to={`${match.path}/basics`}/>} />
	</Switch>
);

export default React.memo(BusinessAccountFormRouter);