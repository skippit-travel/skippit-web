import 'scss/layout/layout-default.scss';
import React, { Component, Fragment } from 'react';
import { Route, Switch } from 'react-router-dom';
import Header from 'components/header';
import Home from 'components/home';
import AuthRouter from 'components/auth/auth-router';
import CompleteProfile from 'components/business/account/form/complete-profile';
import EditProfile from 'components/business/account/form/edit-profile';
import BusinessAccountPage from 'components/business/account/public/business-account-page';

class LayoutDefault extends Component {
	render() {
		return <Fragment>
			<Header {...this.props} />
			<main>
				<Switch>
					<Route exact path="/" component={Home} />
					<Route path="/auth" component={AuthRouter} />
					<Route path="/complete-profile" component={CompleteProfile} />
					<Route path="/edit-profile" component={EditProfile} />
					<Route path="/a/:id" component={BusinessAccountPage} />
				</Switch>
			</main>
		</Fragment>
	}
}

export default LayoutDefault;