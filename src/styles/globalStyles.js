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
  
  h1, h2, h3, h4, h5, h6 {
    margin: 0;
  }

  ul, li {
    margin:0;
    padding:0;
    list-style:none;
  }

  a {
    color: inherit;
  }
  
  button {
    margin: 0;
    padding: 0;
    background: none;
    border: none;
    outline: 0;
  }
  
  p {
    margin: 0;
  }
`;

export default GlobalStyle;
