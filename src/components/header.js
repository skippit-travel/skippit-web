import 'scss/header.scss';
import React, {Fragment, PureComponent} from 'react';
import { connect } from 'react-redux';
import { Link } from 'react-router-dom';
import withI18n from 'hoc/with-i18n';
import Globals from 'utils/globals';
import { AuthUtils } from 'utils';
import { logout } from 'actions/auth';
import Button from 'components/general/button';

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
					<Button className="button--link" onClick={() => this.props.setLocale(Globals.LOCALES.en)}>En</Button>
					<Button className="button--link" onClick={() => this.props.setLocale(Globals.LOCALES.el)}>El</Button>
				</div>
				<div className="auth-links">
					{
						AuthUtils.isLoggedIn() &&
						<Button className="button--link" onClick={this.onLogout.bind(this)}>Logout</Button>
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