import PropTypes from 'prop-types';
import styled from 'styled-components';
import React, { useState } from 'react';
import withI18n from 'hoc/with-i18n';
import { Link } from 'react-router-dom';
import onClickOutside from 'react-onclickoutside';
import { ButtonLink } from 'components/general/button';

const HeaderUser = styled.div`
	position:relative;
`;
const Menu = styled.div`
	display:${props => props.isActive ? 'block' : 'none'};
	width:150px;
	padding:10px 0;
	position:absolute;
	top:calc(100% + 20px);
	right:0;
	background:#fff;
	box-shadow:0 2px 7px rgba(0,0,0,.15);
	z-index:99;
`;
const Item = styled.li`
	padding:5px 20px;
`;

const HeaderUserMenu = ({firstName, lastName, t, onLogout}) => {
	const [isOpen, setIsOpen] = useState(false);
	const toggle = () => setIsOpen(io => !io);
	const close = () => setIsOpen(false);
	HeaderUserMenu.handleClickOutside = () => setIsOpen(false);
	return (
		<HeaderUser>
			<ButtonLink type="button" onClick={toggle}>{`${firstName} ${lastName}`}</ButtonLink>
			<Menu isActive={isOpen}>
				<ul>
					<Item><Link to="/profile/basics" onClick={close}>{t("header.user.menu.profile")}</Link></Item>
					<Item><Link to="/settings" onClick={close}>{t("header.user.menu.settings")}</Link></Item>
					<Item><ButtonLink onClick={onLogout}>{t("header.user.menu.logout")}</ButtonLink></Item>
				</ul>
			</Menu>
		</HeaderUser>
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