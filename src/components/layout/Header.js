import styled from "styled-components";
import React, { useCallback } from "react";
import { Link, NavLink } from "react-router-dom";
import withI18n from "hoc/with-i18n";
import { AuthUtils } from "utils";
import { useMe } from "context/me-context";
import HeaderUserMenu from "components/layout/HeaderUserMenu";

import { mediaQueries } from "utils";

const HeaderCont = styled.header`
  padding: 10px 15px;
  display: flex;
  flex-direction: column;
  align-items: center;
  box-sizing: border-box;
  box-shadow: 0 0 3px rgba(200, 200, 200, 1);

  ${mediaQueries.desktop`
		height: 50px;
		flex-flow: row nowrap;
		justify-content: space-between;
	`}

  ${mediaQueries.xldesktop`
		padding:10px 25px;
	`}
`;
const MenuUl = styled.ul`
  display: flex;
`;
const MenuItem = styled.li`
  padding: 0 5px;
  .active {
    border-bottom: 2px solid #1e90ff;
  }
`;

const Header = ({ history, t, className }) => {
  const [me, dispatch] = useMe();
  const onLogout = useCallback(() => {
    AuthUtils.logout();
    dispatch({ type: "unload" });
    history.push("/");
  }, [history, dispatch]);

  return (
    <HeaderCont className={`header ${className}`}>
      <div className="header__logo">
        <Link to="/">Logo</Link>
      </div>
      <div className="header__menu">
        {AuthUtils.isLoggedIn() && AuthUtils.isBusiness() && (
          <MenuUl>
            <MenuItem className="header__menu__item">
              <NavLink to="/bookings">Bookings</NavLink>
            </MenuItem>
            <MenuItem className="header__menu__item">
              <NavLink to="/availabilities">Availabilities</NavLink>
            </MenuItem>
          </MenuUl>
        )}
      </div>
      <div className="header__menu">
        {AuthUtils.isLoggedIn() ? (
          <HeaderUserMenu
            firstName={me.firstName}
            lastName={me.lastName}
            onLogout={onLogout}
          />
        ) : (
          <MenuUl>
            <MenuItem>
              <Link to="/auth/register/business">
                {t("header.become.skipper")}
              </Link>
            </MenuItem>
            <MenuItem>
              <Link to="/auth/register/user">{t("header.register")}</Link>
            </MenuItem>
            <MenuItem>
              <Link to="/auth/login">{t("header.login")}</Link>
            </MenuItem>
          </MenuUl>
        )}
      </div>
    </HeaderCont>
  );
};

export default React.memo(withI18n(Header));
