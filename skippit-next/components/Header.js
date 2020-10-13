import styled from 'styled-components';
import Link from 'next/link';
// import withI18n from '../hoc/with-i18n';
import { AuthUtils, mediaQueries } from '../utils';
// import { useMe } from 'context/me-context';
// import HeaderUserMenu from 'components/layout/HeaderUserMenu';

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

const Header = () => (
  <HeaderCont className="header">
    <div className="header__logo">
      <Link href="/">Logo</Link>
    </div>
    <div className="header__menu">
      <MenuUl>
        <MenuItem>
          <Link href="/auth/register/business">
            Business
          </Link>
        </MenuItem>
        <MenuItem>
          <Link href="/auth/register/user">
            User
          </Link>
        </MenuItem>
        <MenuItem>
          <Link href="/auth/login">
            Login
          </Link>
        </MenuItem>
      </MenuUl>
    </div>
  </HeaderCont>
);

export default Header;
