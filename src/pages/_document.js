import Document, { Html, Head, Main, NextScript } from 'next/document';
import { ServerStyleSheet } from 'styled-components';

// https://mui.com/styles/advanced/#next-js
export default class MyDocument extends Document {
  render() {
    return (
      <Html>
        <Head />
        <body>
          <Main />
          <NextScript />
        </body>
      </Html>
    );
  }
}

// https://github.com/vercel/next.js/blob/master/examples/with-styled-components/pages/_document.js
MyDocument.getInitialProps = async (ctx) => {
  const sheet = new ServerStyleSheet();
  const originalRenderPage = ctx.renderPage;

  try {
    ctx.renderPage = () =>
      originalRenderPage({
        enhanceApp: (App) => (props) => sheet.collectStyles(<App {...props} />),
      });

    const initialProps = await Document.getInitialProps(ctx);
    return {
      ...initialProps,
      styles: (
        <>
          {initialProps.styles}
          {sheet.getStyleElement()}
        </>
      ),
    };
  } finally {
    sheet.seal();
  }
};

// export default class MyDocument extends Document {
//   static async getInitialProps(ctx) {
//     const sheetsMui = new ServerStyleSheets();
//     const sheetStyled = new ServerStyleSheet();
//     const originalRenderPage = ctx.renderPage;
//
//     try {
//       ctx.renderPage = () => originalRenderPage({
//         enhanceApp: (App) => (props) => sheetsMui.collect(
//           sheetStyled.collectStyles(<App {...props} />),
//         ),
//       });
//
//       const initialProps = await Document.getInitialProps(ctx);
//       return {
//         ...initialProps,
//         styles: (
//           <>
//             {initialProps.styles}
//             {sheetsMui.getStyleElement()}
//             {sheetStyled.getStyleElement()}
//           </>
//         ),
//       };
//     } finally {
//       sheetStyled.seal();
//     }
//   }
// }
