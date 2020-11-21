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
  display: flex;
  flex-direction: column;
  padding: ${props => props.theme.space.external};
  display: flex;
  justify-content: center;
  align-items: flex-start;
  width: 100%;
  max-width: 1280px;
  margin: 0 auto;
  ${(props) => props.theme.breakpoints.tablet`
    padding: 2em;
  `}
`;

const LayoutListingWizard = ({ title, navItems, data, validate, onSubmit, showNext, onBack, onSkip, children }) => (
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
    {/*<CenterSC>*/}
      <Formik
        initialValues={data}
        validate={validate}
        onSubmit={onSubmit}
        enableReinitialize
      >
        {
          () => (
            <FormSC>
              <MainSc>
                {children}
              </MainSc>
              <ListingButtons
                showNext={showNext}
                onBack={onBack}
                onSkip={onSkip}
              />

            </FormSC>
          )
        }
      </Formik>
    {/*</CenterSC>*/}
  </ContainerSc>
);

LayoutListingWizard.propTypes = {
  title: PropTypes.string.isRequired,
  navItems: PropTypes.arrayOf(NavItemShape).isRequired,
  data: PropTypes.object.isRequired,
  validate: PropTypes.func.isRequired,
  onSubmit: PropTypes.func.isRequired,
  showNext: PropTypes.bool,
  onBack: PropTypes.func,
  onSkip: PropTypes.func,
  children: PropTypes.node.isRequired,
};

LayoutListingWizard.defaultProps = {
  showNext: true,
  onBack: undefined,
  onSkip: undefined,
};

export default LayoutListingWizard;
