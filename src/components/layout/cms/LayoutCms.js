import PropTypes from 'prop-types';
import useI18n from 'i18n/useI18n';
import { useAuthenticated, logout } from 'auth';
import Head from 'next/head';
import Header from 'components/layout/header/Header';
import Footer from 'components/layout/footer/Footer';
import AsideCms from 'components/layout/cms/AsideCms';
import styled from 'styled-components';

const LayoutCmsSC = styled.div`
  height: 100vh;
  display: grid;
  grid-template-columns: 250px 1fr;
  grid-template-rows: 50px 1fr;
`;
const HeaderSC = styled(Header)`
  grid-row:1;
  grid-column:1/3;
`;
const FooterSC = styled(Footer)`
  grid-row:3;
  grid-column:1/3;
`;
const AsideSC = styled(AsideCms)`
  grid-row:2;
  grid-column:1;
`;
const MainSC = styled.main`
  grid-row:2;
  grid-column:2/4;
  padding:20px 40px;
  overflow-y:auto;
`;

const LayoutCms = ({ title, children }) => {
  const { t } = useI18n();
  const { isAuthenticated, authorities } = useAuthenticated();
  return (
    <LayoutCmsSC>
      <Head>
        <title>{title}</title>
        <meta charSet="utf-8" />
        <meta name="viewport" content="initial-scale=1.0, width=device-width" />
        <link rel="icon" href="/favicon.ico" />
      </Head>
      <HeaderSC
        isAuthenticated={isAuthenticated}
        authorities={authorities}
        onLogout={logout}
        t={t}
      />
      <AsideSC />
      <MainSC>
        {children}
      </MainSC>
      <FooterSC isAuthenticated={isAuthenticated} t={t} />
    </LayoutCmsSC>
  );
};

LayoutCms.propTypes = {
  title: PropTypes.string,
  children: PropTypes.oneOfType([PropTypes.element, PropTypes.string]).isRequired,
};
LayoutCms.defaultProps = {
  title: 'Skippit',
};

export default LayoutCms;
