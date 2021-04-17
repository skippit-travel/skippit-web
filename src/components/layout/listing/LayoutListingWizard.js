import { useCallback, useState } from 'react';
import PropTypes from 'prop-types';
import Head from 'next/head';
import { ListingStepShape } from 'components/layout/listing/layout-listing-shapes';
import ListingNav from 'components/layout/listing/ListingNav';
import ListingButtons from 'components/layout/listing/ListingButtons';
import MenuIcon from '@material-ui/icons/Menu';
import styled from 'styled-components';

const ContainerSc = styled.div`
  display: flex;
  height: 100vh;
`;
const AsideSC = styled.aside`
  width: 260px;
  height: 100vh;
  padding-top: ${props => props.theme.space.external};
  padding-bottom: ${props => props.theme.space.external};
  background: ${props => props.theme.palette.background.aside};
  box-shadow: rgba(0, 0, 0, 0.05) -4px 0px 20px inset;
  transition: 0.3s margin;
  ${({ isHidden }) => isHidden && `
      margin-left: -260px;
    `}
  ${(props) => props.theme.breakpoints.desktop`
    margin-left: 0;
  `}
`;
const CenterSC = styled.div`
  flex: 1;
  display: flex;
  flex-direction: column;
  max-width: 600px;
  width: 100%;
  margin: 0 auto;
`;
const MainSc = styled.main`
  flex: 1;
  padding: ${props => props.theme.space.external};
  display: flex;
  flex-direction: column;
  width: 100%;
  height: 100vh;
  overflow: auto;
  ${(props) => props.theme.breakpoints.tablet`
    padding: 2em;
  `}
`;
const HeaderSC = styled.header`
  display: flex;
  align-items: center;
  font-weight: bold;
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

const LayoutListingWizard = ({ formRef, title, headerTitle, currentStep, steps, goToStep, children }) => {
  const [isHidden, setIsHidden] = useState(true);
  const onSubmit = useCallback((origin) => {
    if (formRef.current) {
      formRef.current.submitForm()
        .finally(() => origin && goToStep(origin));
    }
  }, [formRef]);

  return (
    <ContainerSc>
      <Head>
        <title>{title}</title>
        <meta charSet="utf-8" />
        <meta name="viewport" content="initial-scale=1.0, width=device-width" />
        <link rel="icon" href="/favicon.ico" />
      </Head>
      <AsideSC isHidden={isHidden}>
        <ListingNav
          items={steps}
          onSubmit={onSubmit}
        />
      </AsideSC>
      <MainSc>
        <HeaderSC>
          <BurgerButton onClick={() => setIsHidden(!isHidden)}>
            <MenuIcon />
          </BurgerButton>
          {headerTitle}
        </HeaderSC>
        <CenterSC>
          {children}
        </CenterSC>
        <ListingButtons
          back={steps[currentStep].back}
          next={steps[currentStep].next}
          onSubmit={onSubmit}
        />
      </MainSc>
    </ContainerSc>
  );
};

LayoutListingWizard.propTypes = {
  formRef: PropTypes.object.isRequired,
  title: PropTypes.string.isRequired,
  headerTitle: PropTypes.string,
  currentStep: PropTypes.string.isRequired,
  steps: PropTypes.objectOf(ListingStepShape).isRequired,
  goToStep: PropTypes.func.isRequired,
  children: PropTypes.node.isRequired,
};

LayoutListingWizard.defaultProps = {
  headerTitle: '',
};

export default LayoutListingWizard;
