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
const FooterSC = styled(Footer)``;
const MainSC = styled.main`
  flex: 1;
  display: flex;
  flex-direction: column;
  width: 100%;
  margin: 0 auto;
  ${({ fullwidth, theme }) => !fullwidth && `
    max-width: ${theme.width.desktop};
    padding: ${theme.space.large} ${theme.space.medium};
  `};
  ${({ fullwidth, theme }) => theme.breakpoints.lgdesktop`
    ${!fullwidth && `
      padding: ${theme.space.large} 0;
    `}
  `};
`;

const LayoutDefault = ({ title, fullwidth, className, children }) => {
  const { t } = useI18n();
  const { initialized, isAuthenticated, authorities } = useAuthenticated();
  return (
    <DefaultLayoutSC className={className}>
      <Head>
        <title>{title}</title>
      </Head>
      <HeaderContainerSC>
        <Header
          isAuthenticated={isAuthenticated}
          authorities={authorities}
          onLogout={logout}
          t={t}
        />
      </HeaderContainerSC>
      <MainSC fullwidth={fullwidth}>
        {initialized && children}
      </MainSC>
      <FooterSC isAuthenticated={isAuthenticated} t={t} />
    </DefaultLayoutSC>
  );
};

LayoutDefault.propTypes = {
  title: PropTypes.string,
  fullwidth: PropTypes.bool,
  className: PropTypes.string,
  children: PropTypes.node.isRequired,
};
LayoutDefault.defaultProps = {
  title: 'Skippit',
  className: '',
};

export default LayoutDefault;
