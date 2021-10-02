import PropTypes from 'prop-types';
import useI18n from 'i18n/useI18n';
import { useAuthenticated, logout } from 'auth';
import Head from 'next/head';
import Header from 'components/layout/header/Header';
import Footer from 'components/layout/footer/Footer';
import styled from 'styled-components';

const DefaultLayoutSC = styled.div`
  display: flex;
  flex-direction: column;
  height: 100vh;
  padding-top: 56px;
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
  padding: ${props => props.theme.space.large} ${props => props.theme.space.medium};
  display: flex;
  flex-direction: column;
  width: 100%;
  max-width: ${props => props.theme.width.desktop};
  margin: 0 auto;
  ${({ theme }) => theme.breakpoints.lgdesktop`
    padding: ${theme.space.large} 0;
  `}
`;

const LayoutDefault = ({ title, className, children }) => {
  const { t } = useI18n();
  const { initialized, isAuthenticated, authorities } = useAuthenticated();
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
          authorities={authorities}
          onLogout={logout}
          t={t}
        />
      </HeaderContainerSC>
      <MainSc>
        {initialized && children}
      </MainSc>
      <FooterSc isAuthenticated={isAuthenticated} t={t} />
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
