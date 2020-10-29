import React from 'react';
import PropTypes from 'prop-types';
import { PermissionShape, useAuthenticated, useAuthorized, logout } from 'auth';
import { mediaQueries } from 'utils';
import Head from 'next/head';
import Header from 'components/layout/header/Header';
import Footer from 'components/layout/footer/Footer';
import styled from 'styled-components';

const DefaultLayoutSC = styled.div`
  display: flex;
  flex-direction: column;
  height: 100vh;
`;
const HeaderSc = styled(Header)``;
const FooterSc = styled(Footer)``;
const MainSc = styled.main`
  flex: 1;
  padding: 2em;
  display: flex;
  justify-content: center;
  align-items: flex-start;
  ${mediaQueries.xldesktop`
    padding: 0;
    width: 1280px;
    margin: 0 auto;
  `}
`;

const LayoutDefault = ({ title, permissions, children }) => {
  const { isAuthenticated } = useAuthenticated();
  const isAuthorized = useAuthorized(permissions);
  return (
    <DefaultLayoutSC>
      <Head>
        <title>{title}</title>
        <meta charSet="utf-8" />
        <meta name="viewport" content="initial-scale=1.0, width=device-width" />
        <link rel="icon" href="/favicon.ico" />
      </Head>
      <HeaderSc
        isAuthenticated={isAuthenticated}
        onLogout={logout}
      />
      <MainSc>
        { isAuthorized && children }
      </MainSc>
      <FooterSc />
    </DefaultLayoutSC>
  );
};

LayoutDefault.propTypes = {
  title: PropTypes.string,
  permissions: PropTypes.arrayOf(PermissionShape),
  children: PropTypes.element.isRequired,
};
LayoutDefault.defaultProps = {
  title: 'Skippit',
  permissions: [],
};

export default LayoutDefault;
