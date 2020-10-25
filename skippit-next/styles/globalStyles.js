import { createGlobalStyle } from 'styled-components';
 
const GlobalStyle = createGlobalStyle`
  body {
    margin: 0;
    padding: 0;
    font-family: Open-Sans, Helvetica, Sans-Serif;
  }

  ul, li {
    margin:0;
    padding:0;
    list-style:none;
  }

  a {
    color: inherit;
    text-decoration: none;
  }
`;
 
export default GlobalStyle;