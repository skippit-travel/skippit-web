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
  padding-top: 50px;
`;
const HeaderContainerSC = styled.div`
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  z-index: 99;
`;
const FooterSc = styled(Footer)``;
const MainSc = styled.main`
  flex: 1;
  padding: 2em 1em;
  display: flex;
  flex-direction: column;
  //justify-content: center;
  align-items: center;
  width: 100%;
  max-width: ${props => props.theme.width.desktop};
  margin: 0 auto;
  ${(props) => props.theme.breakpoints.tablet`
    padding: 2em;
  `}
`;

const LayoutDefault = ({ title, className, children }) => {
  const { initialized, isAuthenticated } = useAuthenticated();
  return (
    <DefaultLayoutSC className={className}>
      <Head>
        <title>{title}</title>
        <meta charSet="utf-8" />
        <meta name="viewport" content="initial-scale=1.0, width=device-width" />
        <link rel="icon" href="/favicon.ico" />
      </Head>
      <HeaderContainerSC>
        <Header
          isAuthenticated={isAuthenticated}
          onLogout={logout}
        />
      </HeaderContainerSC>
      <MainSc>
        {initialized && children}
      </MainSc>
      <FooterSc />
    </DefaultLayoutSC>
  );
};

LayoutDefault.propTypes = {
  title: PropTypes.string,
  className: PropTypes.string,
  children: PropTypes.node.isRequired,
};
LayoutDefault.defaultProps = {
  title: 'Skippit',
  className: '',
};

export default LayoutDefault;
