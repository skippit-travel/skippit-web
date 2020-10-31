import Document from 'next/document';
import { ServerStyleSheets } from '@material-ui/core/styles';
import { ServerStyleSheet } from 'styled-components';

export default class MyDocument extends Document {
  static async getInitialProps(ctx) {
    const sheetsMui = new ServerStyleSheets();
    const sheetStyled = new ServerStyleSheet();
    const originalRenderPage = ctx.renderPage;

    try {
      ctx.renderPage = () => originalRenderPage({
        enhanceApp: (App) => (props) =>
          sheetsMui.collect(
            sheetStyled.collectStyles(<App {...props} />)
          ),
      });

      const initialProps = await Document.getInitialProps(ctx);
      return {
        ...initialProps,
        styles: (
          <>
            {initialProps.styles}
            {sheetsMui.getStyleElement()}
            {sheetStyled.getStyleElement()}
          </>
        ),
      };
    } finally {
      sheetStyled.seal();
    }
  }
}
