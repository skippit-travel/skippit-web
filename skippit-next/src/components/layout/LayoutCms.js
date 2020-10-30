import React from 'react';
import PropTypes from 'prop-types';
import { Permission, withAuth, useAuthenticated, logout } from 'auth';
import Head from 'next/head';
import Header from 'components/layout/header/Header';
import Footer from 'components/layout/footer/Footer';
import styled from 'styled-components';

const LayoutCmsSC = styled.div`
  height: 100vh;
  display: grid;
  grid-template-columns: 250px 1fr 250px;
  grid-template-rows: 50px 1fr;
`;
const HeaderSc = styled(Header)`
  grid-row:1;
  grid-column:1/4;
`;
const FooterSc = styled(Footer)``;
// const AsideSc = styled(AsideCms)`
//   grid-row:2;
//   grid-column:1;
// `;
const MainSc = styled.main`
  grid-row:2;
  grid-column:2/4;
  padding:20px 40px;
  overflow-y:auto;
`;

const LayoutCms = ({ title, children }) => {
  const { isAuthenticated } = useAuthenticated();
  return (
    <LayoutCmsSC>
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
      {/*<CmsAside />*/}
      <MainSc>
        {children}
      </MainSc>
      <FooterSc />
    </LayoutCmsSC>
  );
};

LayoutCms.propTypes = {
  title: PropTypes.string,
  children: PropTypes.element.isRequired,
};
LayoutCms.defaultProps = {
  title: 'Skippit',
};

export default withAuth(LayoutCms, [Permission.ADMIN_AUTHORITY]);
