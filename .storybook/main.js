const path = require('path');

const config = {
  framework: {
    name: "@storybook/react-webpack5",
    options: {}
  },
  stories: ["../src/stories/**/*.stories.@(js|jsx|ts|tsx)"],
  addons: [
    "storybook-addon-material-ui5",
    "@storybook/addon-links",
    "@storybook/addon-essentials"
  ],
  docs: {
    autodocs: true
  },
  webpackFinal: async (config, { configType }) => {
    config.resolve.modules = [
      path.resolve(__dirname, '..'),
      'node_modules',
    ];

    config.resolve.alias = {
      ...config.resolve.alias,
      actions: path.resolve(__dirname, '../src/actions'),
      auth: path.resolve(__dirname, '../src/auth'),
      components: path.resolve(__dirname, '../src/components'),
      context: path.resolve(__dirname, '../src/context'),
      hooks: path.resolve(__dirname, '../src/hooks'),
      i18n: path.resolve(__dirname, '../src/i18n'),
      pages: path.resolve(__dirname, '../src/pages'),
      stories: path.resolve(__dirname, '../src/stories'),
      styles: path.resolve(__dirname, '../src/styles'),
      utils: path.resolve(__dirname, '../src/utils'),
    };

    config.resolve.fallback = {
      "crypto": false,
      "stream": false,
    }

    return config;
  },
};
export default config;