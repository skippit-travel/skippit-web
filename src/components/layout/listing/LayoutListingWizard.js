import PropTypes from 'prop-types';
import { useState } from 'react';
import Head from 'next/head';
import MenuIcon from '@mui/icons-material/Menu';
import LinkButton from 'components/general/button/LinkButton';
import { ListingStepShape } from 'components/layout/listing/layout-listing-shapes';
import ListingNav from 'components/layout/listing/ListingNav';
import ListingButtons from 'components/layout/listing/ListingButtons';
import styled from 'styled-components';

const ContainerSc = styled.div`
  display: grid;
  grid-template-columns: 250px 1fr;
  grid-template-rows: auto 1fr auto;
  grid-template-areas: 
          'aside header'
          'aside main'
          'aside footer';
  height: 100vh;
  
  ${({ isAsideHidden }) => isAsideHidden && `
    grid-template-columns: 0 1fr;
  `}
  ${(props) => props.theme.breakpoints.desktop`
    grid-template-columns: 300px 1fr;
  `}
`;
const AsideSC = styled.aside`
  grid-area: aside;
  padding-bottom: ${props => props.theme.space.external};
  background: ${props => props.theme.palette.background.aside};
  box-shadow: rgba(0, 0, 0, 0.05) -4px 0px 20px inset;
  ${({ isAsideHidden }) => isAsideHidden && `
    margin-left: -300px;
  `}
  ${(props) => props.theme.breakpoints.desktop`
    margin-left: 0;
  `}
`;
const AsideHeaderSC = styled.header`
  padding: ${props => props.theme.space.xsmall} ${props => props.theme.space.external};
  display: flex;
  align-items: center;
  justify-content: space-between;
`;
const SaveExitSC = styled(LinkButton)`
  line-height: 1;
  text-transform: none;
  text-decoration: underline;
`;
const FooterSC = styled.footer`
  grid-area: footer;
  padding: ${({ theme }) => theme.space.xsmall} ${({ theme }) => theme.space.external};
  border-top: 2px solid #EBEBEB;
  background: rgb(254, 254, 254);
`;
const HeaderSC = styled.header`
  grid-area: header;
  padding: ${({ theme }) => theme.space.xsmall} ${({ theme }) => theme.space.external};
  display: flex;
  align-items: center;
  font-weight: bold;
`;
const MainSc = styled.main`
  grid-area: main;
  flex: 1;
  padding: ${props => props.theme.space.external};
  display: flex;
  flex-direction: column;
  overflow: auto;
`;
const CenterSC = styled.div`
  flex: 1;
  display: flex;
  flex-direction: column;
  max-width: 600px;
  width: 100%;
  margin: 0 auto;
`;
const BurgerButton = styled.button`
  display: flex;
  background-color: transparent;
  border: 1px solid ${props => props.theme.palette.primary.extraLight};
  border-radius: 4px;
  cursor: pointer;
  padding: 4px 6px;
  margin-right: 1em;
  ${(props) => props.theme.breakpoints.desktop`
    display: none;
  `}
  &:active, &:focus {
    border-color: transparent;
    background-color: ${props => props.theme.palette.primary.extraLight};
  }
`;

const LayoutListingWizard = ({ title, headerTitle, currentStep, steps, onSaveExit, onDraftSave, children, t }) => {
  const [isAsideHidden, setIsAsideHidden] = useState(true);
  return (
    <ContainerSc isAsideHidden={isAsideHidden}>
      <Head>
        <title>{title}</title>
        <meta charSet="utf-8" />
        <meta name="viewport" content="initial-scale=1.0, width=device-width" />
        <link rel="icon" href="/favicon.ico" />
      </Head>
      <AsideSC isAsideHidden={isAsideHidden}>
        <AsideHeaderSC>
          <span>Logo</span>
          <SaveExitSC onClick={onSaveExit}>
            {t('business.listing.aside.save.exit')}
          </SaveExitSC>
        </AsideHeaderSC>
        <ListingNav
          items={steps}
          onSubmit={onDraftSave}
        />
      </AsideSC>
      <HeaderSC>
        <BurgerButton onClick={() => setIsAsideHidden(!isAsideHidden)}>
          <MenuIcon />
        </BurgerButton>
        {headerTitle}
      </HeaderSC>
      <MainSc onClick={() => setIsAsideHidden(true)}>
        <CenterSC>
          {children}
        </CenterSC>
      </MainSc>
      <FooterSC>
        <ListingButtons
          back={steps[currentStep].back}
          next={steps[currentStep].next}
          isSubmit={currentStep === 'photos'}
          onSubmit={onDraftSave}
        />
      </FooterSC>
    </ContainerSc>
  );
};

LayoutListingWizard.propTypes = {
  title: PropTypes.string.isRequired,
  headerTitle: PropTypes.string,
  currentStep: PropTypes.string.isRequired,
  steps: PropTypes.objectOf(ListingStepShape).isRequired,
  onSaveExit: PropTypes.func,
  onDraftSave: PropTypes.func.isRequired,
  children: PropTypes.node.isRequired,
};

LayoutListingWizard.defaultProps = {
  headerTitle: '',
  onSaveExit: undefined,
};

export default LayoutListingWizard;
