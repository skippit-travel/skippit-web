import React from 'react';
import GlobalStyle from 'styles/globalStyles';

const GlobalStylesComponent = ({ children }) => (
  <>
    <GlobalStyle />
    {children}
  </>
);

const GlobalStylesDecorator = storyFn => <GlobalStylesComponent>{storyFn()}</GlobalStylesComponent>;
export default GlobalStylesDecorator;
