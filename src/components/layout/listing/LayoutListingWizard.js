import React from 'react';
import PropTypes from 'prop-types';
import Head from 'next/head';
import { Formik, Form } from 'formik';
import ListingNav, { NavItemShape } from 'components/layout/listing/LIstingNav';
import ListingButtons from 'components/layout/listing/ListingButtons';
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
`;
const CenterSC = styled.div`
  flex: 1;
  display: flex;
  flex-direction: column;
`;
const FormSC = styled(Form)`
  flex: 1;
  display: flex;
  flex-direction: column;
`;
const MainSc = styled.main`
  flex: 1;
  padding: ${props => props.theme.space.external};
  display: flex;
  flex-direction: column;
  justify-content: center;
  width: 100%;
  max-width: 1280px;
  margin: 0 auto;
  ${(props) => props.theme.breakpoints.tablet`
    padding: 2em;
  `}
`;

const HeaderSC = styled.header`
  display: flex;
  font-weight: bold;
`;

const LayoutListingWizard = ({ title, headerTitle, navItems, data, validate, onSubmit, showNext, onBack, onSkip, children }) => (
  <ContainerSc>
    <Head>
      <title>{title}</title>
      <meta charSet="utf-8" />
      <meta name="viewport" content="initial-scale=1.0, width=device-width" />
      <link rel="icon" href="/favicon.ico" />
    </Head>
    <AsideSC>
      <ListingNav
        items={navItems}
      />
    </AsideSC>
    {/* <CenterSC> */}
    <MainSc>
      <HeaderSC>
        {headerTitle}
      </HeaderSC>
      <Formik
        initialValues={data}
        validate={validate}
        onSubmit={onSubmit}
        enableReinitialize
      >
        {
        () => (
          <FormSC>
            {children}
            <ListingButtons
              showNext={showNext}
              onBack={onBack}
              onSkip={onSkip}
            />
          </FormSC>
        )
      }
      </Formik>
    </MainSc>
    {/* </CenterSC> */}
  </ContainerSc>
);

LayoutListingWizard.propTypes = {
  title: PropTypes.string.isRequired,
  headerTitle: PropTypes.string,
  navItems: PropTypes.arrayOf(NavItemShape).isRequired,
  data: PropTypes.object.isRequired,
  validate: PropTypes.func,
  onSubmit: PropTypes.func.isRequired,
  showNext: PropTypes.bool,
  onBack: PropTypes.func,
  onSkip: PropTypes.func,
  children: PropTypes.node.isRequired,
};

LayoutListingWizard.defaultProps = {
  validate: () => {},
  headerTitle: '',
  showNext: true,
  onBack: undefined,
  onSkip: undefined,
};

export default LayoutListingWizard;
