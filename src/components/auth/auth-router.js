import React from 'react';
import { Switch, Route } from 'react-router-dom';
import { AuthUtils } from 'utils';
import LoginForm from './login-form';
import RegisterForm from './register-form';
import RegisterConfirm from './register-confirm';

class AuthRouter extends React.PureComponent {

	state = {
		isLoggedIn: AuthUtils.isLoggedIn()
	};

	componentDidMount() {
		if ( this.state.isLoggedIn ) {
			this.props.history.replace('/');
		}
	}

	render() {
		if ( this.state.isLoggedIn ) return null;
		return (
			<Switch>
				<Route path="/auth/login" component={LoginForm} />
				<Route path="/auth/register/business" render={props =>
					// eslint-disable-next-line
					<RegisterForm title="auth.register.business.title" role="role.business.account" {...props}/>} />
				<Route path="/auth/register/user" render={props =>
					// eslint-disable-next-line
					<RegisterForm title="auth.register.user.title" role="role.user" {...props}/>} />
				<Route path="/auth/confirm/:token" component={RegisterConfirm} />
			</Switch>
		);
	}
}

export default AuthRouter;