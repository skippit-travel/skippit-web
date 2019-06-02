import React from 'react';
import { Switch, Route } from 'react-router-dom';
import { AuthUtils } from 'utils';
import LoginForm from './LoginForm';
import RegisterForm from './RegisterForm';
import RegisterConfirm from './RegisterConfirm';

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
				<Route path="/auth/confirm/:token" render={({match, history}) => <RegisterConfirm token={match.params.token} history={history}/>} />
			</Switch>
		);
	}
}

export default AuthRouter;