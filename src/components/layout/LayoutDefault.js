import PropTypes from 'prop-types';
import { useAuthenticated } from 'auth';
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
  height: ${({ $fullHeight }) => $fullHeight ? '100%' : 'initial'};
  overflow: ${({ $fullHeight }) => $fullHeight ? 'hidden' : 'initial'};
  ${({ $fullwidth, $hideFooter, theme }) => !$fullwidth && `
    max-width: ${theme.width.desktop};
    padding: ${theme.space.medium};
    padding-top: ${$hideFooter ? 0 : theme.space.large};
    padding-bottom: ${$hideFooter ? 0 : theme.space.large};
  `};
  ${({ $fullwidth, $hideFooter, theme }) => theme.media.desktop`
    ${!$fullwidth && `
      padding: ${theme.space.medium} 0;
      padding-top: ${$hideFooter ? 0 : theme.space.medium};
      padding-bottom: ${$hideFooter ? 0 : theme.space.medium};
    `}
  `};
  ${({ $fullwidth, $hideFooter, theme }) => theme.media.desktopLarge`
    ${!$fullwidth && `
      max-width: ${theme.width.desktopLarge};
    `}
  `};
  ${({ $fullwidth, $hideFooter, theme }) => theme.media.desktopXLarge`
    ${!$fullwidth && `
      max-width: ${theme.width.desktopXLarge};
    `}
  `};
`;

const LayoutDefault = ({
  title = 'Skippit',
  isBusinessView = false,
  hideFooter = false,
  fullwidth,
  fullHeight = false,
  className = '',
  children
}) => {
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
          isBusinessView={isBusinessView}
        />
      </HeaderContainerSC>
      <MainSC $fullwidth={fullwidth} $fullHeight={fullHeight} $hideFooter={hideFooter}>
        {initialized && children}
      </MainSC>
      {!hideFooter &&
        <FooterSC isAuthenticated={isAuthenticated} authorities={authorities} />
      }
    </DefaultLayoutSC>
  );
};

LayoutDefault.propTypes = {
  title: PropTypes.string,
  isBusinessView: PropTypes.bool,
  hideFooter: PropTypes.bool,
  fullwidth: PropTypes.bool,
  fullHeight: PropTypes.bool,
  className: PropTypes.string,
  children: PropTypes.node.isRequired,
};

export default LayoutDefault;
