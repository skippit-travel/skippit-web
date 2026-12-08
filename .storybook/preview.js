import { withThemeFromJSXProvider } from '@storybook/addon-styling';

const preview = {
  parameters: {
    actions: { argTypesRegex: '^on[A-Z].*' },
  },
  decorators: [
    withThemeFromJSXProvider({
      defaultTheme: 'default',
    }),
    // muiTheme([]),
  ],
};

export default preview;
