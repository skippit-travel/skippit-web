import PropTypes from 'prop-types';
import Head from 'next/head';
import { useState } from 'react';
import useI18n from 'i18n/useI18n';
import routes from 'utils/vars/routes';
import Button from 'components/general/button';
import MenuIcon from '@mui/icons-material/Menu';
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

  ${({ $isAsideHidden }) =>
    $isAsideHidden &&
    `
    grid-template-columns: 0 1fr;
  `}
  ${props => props.theme.media.desktop`
    grid-template-columns: 300px 1fr;
  `}
`;
const AsideSC = styled.aside`
  grid-area: aside;
  padding-bottom: ${props => props.theme.space.external};
  background: ${props => props.theme.palette.background.aside};
  box-shadow: rgba(0, 0, 0, 0.05) -4px 0px 20px inset;
  ${({ $isAsideHidden }) =>
    $isAsideHidden &&
    `
    margin-left: -300px;
  `}
  ${props => props.theme.media.desktop`
    margin-left: 0;
  `}
`;
const AsideHeaderSC = styled.header`
  padding: ${props => props.theme.space.xsmall} ${props => props.theme.space.external};
  display: flex;
  align-items: center;
  justify-content: space-between;
`;
const FooterSC = styled.footer`
  grid-area: footer;
  padding: ${({ theme }) => theme.space.xsmall} ${({ theme }) => theme.space.external};
  border-top: 2px solid #ebebeb;
  background: rgb(254, 254, 254);
`;
const HeaderSC = styled.header`
  grid-area: header;
  padding: ${({ theme }) => theme.space.xsmall} ${({ theme }) => theme.space.external};
  display: flex;
  align-items: center;
  font-weight: bold;
  border-bottom: 1px solid #ebebeb;
`;
const HeaderButtonsSC = styled.div`
  margin-left: auto;
  display: flex;
  align-items: center;
  gap: ${({ theme }) => theme.space.xsmall};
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
  ${props => props.theme.media.desktop`
    display: none;
  `}
  &:active, &:focus {
    border-color: transparent;
    background-color: ${props => props.theme.palette.primary.extraLight};
  }
`;

const LayoutListingWizard = ({
  tabTitle,
  headerTitle = '',
  errors,
  steps,
  currentStep,
  lastVisitedStep,
  onSaveExit = undefined,
  onDraftSave,
  children,
}) => {
  const { t } = useI18n();
  const [isAsideHidden, setIsAsideHidden] = useState(true);
  return (
    <ContainerSc $isAsideHidden={isAsideHidden}>
      <Head>
        <title>{tabTitle}</title>
        <meta charSet="utf-8" />
        <meta name="viewport" content="initial-scale=1.0, width=device-width" />
        <link rel="icon" href="/favicon.ico" />
      </Head>
      <AsideSC $isAsideHidden={isAsideHidden}>
        <AsideHeaderSC>
          <span>Logo</span>
        </AsideHeaderSC>
        <ListingNav steps={steps} currentStep={currentStep} lastVisitedStep={lastVisitedStep} errors={errors} onSubmit={onDraftSave} />
      </AsideSC>
      <HeaderSC>
        <BurgerButton type="button" onClick={() => setIsAsideHidden(!isAsideHidden)}>
          <MenuIcon />
        </BurgerButton>
        {headerTitle}
        <HeaderButtonsSC>
          <Button href={routes.BUSINESS_LISTINGS} size="small" color="error" variant="outlined">
            Cancel
          </Button>
          <Button onClick={onSaveExit} size="small" color="success" variant="outlined">
            {t('business.listing.profile.save.exit')}
          </Button>
        </HeaderButtonsSC>
      </HeaderSC>
      <MainSc onClick={() => setIsAsideHidden(true)}>
        <CenterSC>{children}</CenterSC>
      </MainSc>
      <FooterSC>
        <ListingButtons
          isFirstStep={steps[currentStep]?.isFirst}
          isLastStep={steps[currentStep]?.isLast}
          onSubmit={onDraftSave}
          onSaveExit={onSaveExit}
        />
      </FooterSC>
    </ContainerSc>
  );
};

LayoutListingWizard.propTypes = {
  tabTitle: PropTypes.string.isRequired,
  headerTitle: PropTypes.string,
  errors: PropTypes.object,
  steps: PropTypes.object.isRequired,
  currentStep: PropTypes.string,
  lastVisitedStep: PropTypes.string.isRequired,
  onSaveExit: PropTypes.func,
  onDraftSave: PropTypes.func.isRequired,
  children: PropTypes.node.isRequired,
};

export default LayoutListingWizard;
