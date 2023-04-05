import React from 'react';
import GlobalStyle from '../../src/styles/globalStyles';

const GlobalStylesComponent = ({ children }) => (
  <>
    <GlobalStyle />
    {children}
  </>
);

const GlobalStylesDecorator = storyFn => <GlobalStylesComponent>{storyFn()}</GlobalStylesComponent>;
export default GlobalStylesDecorator;
