import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import onClickOutside from 'react-onclickoutside';
import { ButtonLink } from 'components/general/button';

import "scss/layout/header-user-menu.scss";

const HeaderUserMenu = ({onLogout}) => {
	const [isOpen, setIsOpen] = useState(false);
	const toggle = () => setIsOpen(!isOpen);
	HeaderUserMenu.handleClickOutside = () => setIsOpen(false);
	const isOpenClass = isOpen ? 'is-open' : '';
	return (
		<div className={`header-user`}>
			<ButtonLink type="button" onClick={toggle}>User name</ButtonLink>
			<div className={`header-user__menu ${isOpenClass}`}>
				<ul>
					<li><Link to="/settings" onClick={() => setIsOpen(false)}>Settings</Link></li>
					<li><ButtonLink onClick={onLogout}>Logout</ButtonLink></li>
				</ul>
			</div>
		</div>
	);
};

const clickOutsideConfig = {
	handleClickOutside: () => HeaderUserMenu.handleClickOutside
};

export default React.memo(onClickOutside(HeaderUserMenu, clickOutsideConfig));