module.exports = {
  env: {
    browser: true,
    es2021: true,
    node: true,
  },
  extends: [
    'plugin:react/recommended',
    // 'airbnb',
    'next',
  ],
  parserOptions: {
    ecmaFeatures: {
      jsx: true,
    },
    ecmaVersion: 12,
    sourceType: 'module',
  },
  plugins: [
    'react',
  ],
  rules: {
    'arrow-parens': [0],
    'object-curly-newline': [0],
    'react/button-has-type': [0],
    'react/forbid-prop-types': [0],
    'react/react-in-jsx-scope': [0],
    'react/jsx-props-no-spreading': [0],
    'react/jsx-filename-extension': [1, { extensions: ['.js', '.jsx'] }],
    // 'max-len': ['error', { code: 140 }],
    'max-len': "off",
  },
  settings: {
    'import/resolver': {
      node: {
        paths: ['src'],
      },
    },
  },
};
