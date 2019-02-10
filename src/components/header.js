import 'scss/header.scss';
import React, { PureComponent } from 'react';
import { connect } from 'react-redux';
import { Link } from 'react-router-dom';
import withI18n from 'hoc/with-i18n';
import Globals from 'utils/globals';
import { AuthUtils } from 'utils';
import { logout } from 'actions/auth';
import { Button, ButtonLink } from 'components/general/button';

class Header extends PureComponent {

	onLogout = () => this.props.logout(() => this.props.history.push("/"));

	render() {
		const { t, setLocale } = this.props;
		return (
			<header>
				<div className="logo">
					<Link to="/">Logo</Link>
				</div>
				<div className="language-links">
					<Button className="button--link" onClick={() => setLocale(Globals.LOCALES.en)}>En</Button>
					<Button className="button--link" onClick={() => setLocale(Globals.LOCALES.el)}>El</Button>
				</div>
				<div className="auth-links">
					{
						AuthUtils.isLoggedIn() &&
						<ButtonLink className="button--link" onClick={this.onLogout}>{t("header.logout")}</ButtonLink>
					}
					{
						!AuthUtils.isLoggedIn() &&
						<>
							<Link to="/auth/register/business">{t("header.become.skipper")}</Link>
							<Link to="/auth/register/user">{t("header.register")}</Link>
							<Link to="/auth/login">{t("header.login")}</Link>
						</>
					}
				</div>
			</header>
		);
	}
}

export default connect(null, { logout })(withI18n(Header));