import React from 'react';
import PropTypes from 'prop-types';
import { useAuthenticated, logout } from 'auth';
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
  padding: 2em 1em;
  display: flex;
  justify-content: center;
  align-items: flex-start;
  width: 100%;
  max-width: 1280px;
  margin: 0 auto;
  flex-direction: column;
  align-items: center;
  ${(props) => props.theme.breakpoints.tablet`
    padding: 2em;
  `}
`;

const LayoutDefault = ({ title, children }) => {
  const { initialized, isAuthenticated } = useAuthenticated();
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
        {initialized && children}
      </MainSc>
      <FooterSc />
    </DefaultLayoutSC>
  );
};

LayoutDefault.propTypes = {
  title: PropTypes.string,
  children: PropTypes.element.isRequired,
};
LayoutDefault.defaultProps = {
  title: 'Skippit',
};

export default LayoutDefault;
