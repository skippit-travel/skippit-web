import React, { PureComponent } from 'react';
import { Link, NavLink } from 'react-router-dom';
import withI18n from 'hoc/with-i18n';
import Globals from 'utils/globals';
import { AuthUtils } from 'utils';
import { logout } from 'actions/auth';
import { Button } from 'components/general/button';
import HeaderUserMenu from 'components/layout/header-user-menu';

import 'scss/layout/header.scss';

class Header extends PureComponent {

	onLogout = () => {
		logout();
		this.props.history.push("/");
	};

	render() {
		const { t, setLocale } = this.props;
		return (
			<header className="header">
				<div className="header__logo">
					<Link to="/">Logo</Link>
				</div>
				<div className="header__menu">
					{
						AuthUtils.isLoggedIn() &&
						<ul className="header__menu__ul">
							<li className="header__menu__item"><NavLink to="/bookings">Bookings</NavLink></li>
							<li className="header__menu__item"><NavLink to="/availabilities">Availabilities</NavLink></li>
						</ul>
					}
				</div>
				<div className="language-links">
					<Button className="button--link" onClick={() => setLocale(Globals.LOCALES.en)}>En</Button>
					<Button className="button--link" onClick={() => setLocale(Globals.LOCALES.el)}>El</Button>
				</div>
				<div className="header__menu">
					{
						AuthUtils.isLoggedIn() &&
						<HeaderUserMenu onLogout={this.onLogout}/>
					}
					{
						!AuthUtils.isLoggedIn() &&
						<ul className="header__menu__ul">
							<li className="header__menu__item"><Link to="/auth/register/business">{t("header.become.skipper")}</Link></li>
							<li className="header__menu__item"><Link to="/auth/register/user">{t("header.register")}</Link></li>
							<li className="header__menu__item"><Link to="/auth/login">{t("header.login")}</Link></li>
						</ul>
					}
				</div>
			</header>
		);
	}
}

export default withI18n(Header);