import PropTypes from 'prop-types';
import React, { useState } from 'react';
import withI18n from 'hoc/with-i18n';
import { Link } from 'react-router-dom';
import onClickOutside from 'react-onclickoutside';
import { ButtonLink } from 'components/general/button';

import "scss/layout/header-user-menu.scss";

const HeaderUserMenu = ({firstName, lastName, t, onLogout}) => {
	const [isOpen, setIsOpen] = useState(false);
	const toggle = () => setIsOpen(io => !io);
	const close = () => setIsOpen(false);
	HeaderUserMenu.handleClickOutside = () => setIsOpen(false);
	const isOpenClass = isOpen ? 'is-open' : '';
	return (
		<div className={`header-user`}>
			<ButtonLink type="button" onClick={toggle}>{`${firstName} ${lastName}`}</ButtonLink>
			<div className={`header-user__menu ${isOpenClass}`}>
				<ul>
					<li className="header-user__menu__item"><Link to="/profile/basics" onClick={close}>{t("header.user.menu.profile")}</Link></li>
					<li className="header-user__menu__item"><Link to="/settings" onClick={close}>{t("header.user.menu.settings")}</Link></li>
					<li className="header-user__menu__item"><ButtonLink onClick={onLogout}>{t("header.user.menu.logout")}</ButtonLink></li>
				</ul>
			</div>
		</div>
	);
};

const clickOutsideConfig = {
	handleClickOutside: () => HeaderUserMenu.handleClickOutside
};

HeaderUserMenu.propTypes = {
	firstName: PropTypes.string.isRequired,
	lastName: PropTypes.string.isRequired
};

export default React.memo(onClickOutside(withI18n(HeaderUserMenu), clickOutsideConfig));