import 'scss/header.scss';
import React, {Fragment, PureComponent} from 'react';
import { connect } from 'react-redux';
import { Link } from 'react-router-dom';
import withI18n from 'hoc/with-i18n';
import Globals from 'utils/globals';
import { AuthUtils } from 'utils';
import { logout } from 'actions/auth';

class Header extends PureComponent {

	onLogout() {
		this.props.logout(() => this.props.history.push("/"));
	}

	render() {
		return (
			<header>
				<div className="logo">
					<Link to="/">Logo</Link>
				</div>
				<div className="language-links">
					<button type="button" onClick={() => this.props.setLocale(Globals.LOCALES.en)}>En</button>
					<button type="button" onClick={() => this.props.setLocale(Globals.LOCALES.el)}>El</button>
				</div>
				<div className="auth-links">
					{
						AuthUtils.isLoggedIn() &&
						<button type="button" onClick={this.onLogout.bind(this)}>Logout</button>
					}
					{
						!AuthUtils.isLoggedIn() &&
						<Fragment>
							<Link to="/auth/register/business">Become a Skipper</Link>
							<Link to="/auth/register/user">Register</Link>
							<Link to="/auth/login">Login</Link>
						</Fragment>
					}
				</div>
			</header>
		);
	}
}

export default connect(null, { logout })(withI18n(Header));