import React from 'react';
import { Link, NavLink } from 'react-router-dom';
import withI18n from 'hoc/with-i18n';
import Globals from 'utils/globals';
import { useMe } from 'context/me-context';
import { AuthUtils } from 'utils';
import { logout } from 'actions/auth';
import { Button } from 'components/general/button';
import HeaderUserMenu from 'components/layout/header-user-menu';

import 'scss/layout/header.scss';

const Header = ({history, t, setLocale}) => {
	const [me, dispatch] = useMe();
	function onLogout() {
		logout();
		dispatch({type:'unload'});
		history.push("/");
	};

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
					<HeaderUserMenu firstName={me.firstName} lastName={me.lastName} onLogout={onLogout}/>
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

export default React.memo(withI18n(Header));