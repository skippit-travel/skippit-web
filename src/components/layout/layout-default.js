import 'scss/layout/layout-default.scss';
import React, { Component, Fragment } from 'react';
import { Route, Switch } from 'react-router-dom';
import Header from 'components/header';
import Home from 'components/home';
import AuthRouter from 'components/auth/auth-router';

class LayoutDefault extends Component {
	render() {
		return <Fragment>
			<Header {...this.props} />
			<main>
				<Switch>
					<Route exact path="/" component={Home} />
					<Route path="/auth" component={AuthRouter} />
				</Switch>
			</main>
		</Fragment>
	}
}

export default LayoutDefault;