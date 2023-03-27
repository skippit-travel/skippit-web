import PropTypes from 'prop-types';
import useI18n from 'i18n/useI18n';
// import { useAuthenticated } from 'auth';
import Footer from 'app/Footer';
import styled from 'styled-components';

import styles from './layout.module.scss';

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
  ${({ fullwidth, theme }) => theme.media.desktop`
    ${!fullwidth && `
      padding: ${theme.space.large} 0;
    `}
  `};
`;

const LayoutDefault = ({ title, fullwidth, className, children }) => {
  const { t } = useI18n();
  // const { initialized, isAuthenticated, authorities } = useAuthenticated();
  return (
    <html>
      <body>
        <div className={styles.LayoutDefault}>
          {/*<Head>*/}
          {/*  <title>{title}</title>*/}
          {/*</Head>*/}
          {/*<HeaderContainerSC>*/}
          {/*  <Header*/}
          {/*    isAuthenticated={isAuthenticated}*/}
          {/*    authorities={authorities}*/}
          {/*    t={t}*/}
          {/*  />*/}
          {/*</HeaderContainerSC>*/}
          <main fullwidth={fullwidth} className={styles.Main}>
            {children}
          </main>
          <Footer t={t} />
        </div>
      </body>
    </html>
  );
};

LayoutDefault.propTypes = {
  title: PropTypes.string,
  fullwidth: PropTypes.bool,
  className: PropTypes.string,
  children: PropTypes.node.isRequired,
};

export default LayoutDefault;
