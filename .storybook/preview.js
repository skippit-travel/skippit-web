import { withThemeFromJSXProvider } from '@storybook/addon-styling';
import PolyglotDecorator from './decorators/PolyglotDecorator';

const preview = {
  parameters: {
    actions: { argTypesRegex: '^on[A-Z].*' },
  },
  decorators: [
    PolyglotDecorator,
    withThemeFromJSXProvider({
      defaultTheme: 'default',
    }),
    // muiTheme([]),
  ],
};

export default preview;
