import 'scss/layout/layout-default.scss';
import React, { Component, Fragment } from 'react';
import { Route, Switch } from 'react-router-dom';
import Header from 'components/header';
import Home from 'components/home';
import AuthRouter from 'components/auth/auth-router';
import CompleteProfile from 'components/business/complete-profile';
import EditProfile from 'components/business/edit-profile';
import BusinessAccountPublic from 'components/business/business-account-public';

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
					<Route path="/a/:id" component={BusinessAccountPublic} />
				</Switch>
			</main>
		</Fragment>
	}
}

export default LayoutDefault;