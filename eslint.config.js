import js from '@eslint/js';
import prettier from 'eslint-plugin-prettier';
import prettierConfig from 'eslint-config-prettier';
import globals from 'globals';
import react from 'eslint-plugin-react';
import reactHooks from 'eslint-plugin-react-hooks';
import reactRefresh from 'eslint-plugin-react-refresh';

export default [
  { ignores: ['dist'] },
  {
    files: ['**/*.{js,jsx}'],
    languageOptions: {
      ecmaVersion: 'latest',
      sourceType: 'module',
      globals: {
        ...globals.browser, // Przeglądarkowe zmienne globalne (np. `window`, `document`)
      },
      parserOptions: {
        ecmaVersion: 'latest',
        ecmaFeatures: { jsx: true },
        sourceType: 'module',
      },
    },
    settings: { react: { version: '18.3' } },
    plugins: {
      react,
      'react-hooks': reactHooks,
      'react-refresh': reactRefresh,
      prettier,
    },
    rules: {
      ...js.configs.recommended.rules,
      ...react.configs.recommended.rules,
      ...react.configs['jsx-runtime'].rules,
      ...reactHooks.configs.recommended.rules,
      'react/jsx-no-target-blank': 'off',
      'react-refresh/only-export-components': ['warn', { allowConstantExport: true }],
      'react/prop-types': 'warn', // Włączenie sprawdzania propTypes
      'eol-last': ['warn', 'always'], // Wymusza pustą linię na końcu pliku
      semi: ['warn', 'always'], // Wymuszenie średników
      'brace-style': ['warn', 'allman'], // Włączenie sprawdzania czy klamry otwierające są w następnej linii
      'object-curly-newline': [
        'error',
        {
          ObjectExpression: { multiline: true, minProperties: 4 },
          ObjectPattern: { multiline: false }, // Nie rozbijaj destrukturyzacji na nową linię
          ImportDeclaration: { multiline: true, minProperties: 4 },
          ExportDeclaration: { multiline: true, minProperties: 4 },
        },
      ],
      'comma-dangle': [
        'error',
        {
          arrays: 'never', // Nie dodawaj przecinków w tablicach
          objects: 'always', // Nie dodawaj przecinków w obiektach
          imports: 'never', // Nie dodawaj przecinków w importach
          exports: 'never', // Nie dodawaj przecinków w eksportach
          functions: 'never', // Nie dodawaj przecinków w funkcjach
        },
      ],
      'prettier/prettier': 'off',
    },
  },
  prettierConfig,
];
