import js from '@eslint/js';
import path from 'node:path';
import globals from 'globals';
import react from 'eslint-plugin-react';
import { fileURLToPath } from 'node:url';
import { FlatCompat } from '@eslint/eslintrc';
import { fixupConfigRules, fixupPluginRules } from '@eslint/compat';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const compat = new FlatCompat({
    baseDirectory: __dirname,
    recommendedConfig: js.configs.recommended,
    allConfig: js.configs.all
});

export default [
    ...fixupConfigRules(compat.extends('plugin:react/recommended', 'next/core-web-vitals', 'prettier')),
    {
        plugins: {
            react: fixupPluginRules(react),
        },

        languageOptions: {
            globals: {
                ...globals.browser,
                ...globals.node,
            },

            ecmaVersion: 12,
            sourceType: "module",

            parserOptions: {
                ecmaFeatures: {
                    jsx: true,
                },
            },
        },

        settings: {
            "import/resolver": {
                node: {
                    paths: ["src"],
                },
            },
        },

        rules: {
            "arrow-parens": [0],
            "object-curly-newline": [0],
            "react/button-has-type": [0],
            "react/forbid-prop-types": [0],
            "react/react-in-jsx-scope": [0],
            "react/jsx-props-no-spreading": [0],

            "react/jsx-filename-extension": [1, {
                extensions: [".js", ".jsx", ".ts", ".tsx"],
            }],

            "max-len": "off",
        },
    },
];