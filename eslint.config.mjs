import nextPlugin from '@next/eslint-plugin-next';
import prettier from 'eslint-config-prettier';
import importPlugin from 'eslint-plugin-import';
import jsxA11y from 'eslint-plugin-jsx-a11y';
import react from 'eslint-plugin-react';
import reactHooks from 'eslint-plugin-react-hooks';
import tseslint from 'typescript-eslint';

const effectBan = {
  name: 'react',
  importNames: ['useEffect', 'useLayoutEffect'],
  message: 'Compute during render, use an event handler or a data hook instead (see CLAUDE.md).',
};
const axiosBan = {
  name: 'axios',
  message: 'Call the backend through src/actions.',
  allowTypeImports: true,
};

const filesWithEffects = [
  'src/auth/withAuth.js',
  'src/auth/withRedirectAuthenticated.js',
  'src/components/auth/social/facebook/useLoadFacebook.js',
  'src/components/auth/social/useSocialLanding.js',
  'src/components/business/profile/CrewListingProfile.js',
  'src/components/cms/table/TableCellInput.tsx',
  'src/components/general/availability/calendar/useAvailabilityCalendar.ts',
  'src/components/general/map/useGoogleMap.ts',
  'src/components/general/map/useGoogleMapMarker.ts',
  'src/components/general/map/useGoogleMapsApi.ts',
  'src/components/general/photo/Gallery.tsx',
  'src/components/layout/listing/LayoutListingWizard.tsx',
  'src/components/messaging/useChat.tsx',
  'src/components/settings/GoogleAnalytics.js',
  'src/hooks/general/useIsScrolled.ts',
  'src/hooks/general/useOpenState.js',
  'src/hooks/general/useWindowSize.js',
];

export default tseslint.config(
  { ignores: ['.next/', 'node_modules/', '.yarn/', 'public/'] },
  tseslint.configs.recommended,
  react.configs.flat.recommended,
  {
    plugins: {
      'react-hooks': reactHooks,
      '@next/next': nextPlugin,
      import: importPlugin,
      'jsx-a11y': jsxA11y,
    },
    settings: { react: { version: 'detect' } },
    rules: {
      ...reactHooks.configs.recommended.rules,
      ...nextPlugin.configs.recommended.rules,
      ...nextPlugin.configs['core-web-vitals'].rules,
      'import/no-anonymous-default-export': 'warn',
      'jsx-a11y/alt-text': ['warn', { elements: ['img'], img: ['Image'] }],
      'jsx-a11y/aria-props': 'warn',
      'jsx-a11y/aria-proptypes': 'warn',
      'jsx-a11y/aria-unsupported-elements': 'warn',
      'jsx-a11y/role-has-required-aria-props': 'warn',
      'jsx-a11y/role-supports-aria-props': 'warn',
      'react/no-unknown-property': 'off',
      'react/react-in-jsx-scope': 'off',
      'react/prop-types': 'off',
      'react/jsx-no-target-blank': 'off',
      '@typescript-eslint/no-explicit-any': 'warn',
      '@typescript-eslint/no-unused-vars': ['error', { args: 'none', caughtErrors: 'none', ignoreRestSiblings: true }],
      '@typescript-eslint/no-unused-expressions': ['error', { allowShortCircuit: true, allowTernary: true }],
      '@typescript-eslint/no-restricted-imports': ['error', { paths: [effectBan, axiosBan] }],
      'no-restricted-imports': ['error', { patterns: [{ group: ['**/*.module.css'], message: 'Use an SCSS module (.module.scss).' }] }],
    },
  },
  {
    files: filesWithEffects,
    rules: { '@typescript-eslint/no-restricted-imports': ['error', { paths: [axiosBan] }] },
  },
  {
    files: ['src/actions/**'],
    rules: { '@typescript-eslint/no-restricted-imports': ['error', { paths: [effectBan] }] },
  },
  {
    files: ['*.config.js'],
    rules: { '@typescript-eslint/no-require-imports': 'off' },
  },
  prettier,
);
