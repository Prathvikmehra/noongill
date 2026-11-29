const { defineConfig } = require('eslint/config');
const expoConfig = require('eslint-config-expo/flat');
const globals = require('globals');

module.exports = defineConfig([
  ...expoConfig,
  {
    ignores: ['dist/*', 'node_modules/*', '.expo/*'],
  },
  {
    rules: {
      'import/named': 'error',
      'import/default': 'error',
      'import/no-unresolved': 'error',
      'import/export': 'error',
      'react-hooks/rules-of-hooks': 'error',
      'no-undef': 'error',
      'no-unused-vars': 'error',
      'no-restricted-imports': [
        'error',
        {
          patterns: [
            {
              group: ['**/data/colors', '**/data/colors.js'],
              message:
                'Use useColors() from utils/ThemeContext.jsx instead of importing data/colors directly.',
            },
          ],
        },
      ],
    },
  },
  {
    // scripts/ uses data/colors directly to check WCAG contrast ratios; ThemeContext owns palettes.
    files: [
      'utils/ThemeContext.jsx',
      'scripts/**/*.js',
      '__tests__/**/*.{js,jsx}',
    ],
    rules: {
      'no-restricted-imports': 'off',
    },
  },
  {
    files: ['scripts/**/*.js'],
    languageOptions: {
      globals: {
        ...globals.node,
      },
    },
  },
  {
    files: ['__tests__/**/*.{js,jsx}'],
    languageOptions: {
      globals: {
        ...globals.jest,
      },
    },
  },
]);
