import { ThemeProvider } from 'styled-components';
import { muiTheme } from 'storybook-addon-material-ui5';
import { withThemeFromJSXProvider } from '@storybook/addon-styling';
import PolyglotDecorator from './decorators/PolyglotDecorator';
import GlobalStylesDecorator from './decorators/GlobalStylesDecorator';
import theme from '../src/styles/theme';

const preview = {
  parameters: {
    actions: { argTypesRegex: "^on[A-Z].*" },
  },
  decorators: [
    PolyglotDecorator,
    GlobalStylesDecorator,
    withThemeFromJSXProvider({
      themes: {
        default: theme,
      },
      defaultTheme: 'default',
      Provider: ThemeProvider,
    }),
    // muiTheme([]),
  ],
};

export default preview;