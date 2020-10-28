import { createGlobalStyle } from 'styled-components';

const GlobalStyle = createGlobalStyle`
  * {
    box-sizing: border-box;
  }

  html {
    font-size: 16px;
    font-family: Helvetica, Arial, sans-serif;
    color: rgba(0, 0, 0, 0.87);
  }

  body {
    margin: 0;
    padding: 0;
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
