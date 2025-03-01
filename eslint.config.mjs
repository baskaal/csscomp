// @ts-expect-error unncessecary

import eslint from '@eslint/js';
import tseslint from 'typescript-eslint';
import { readFileSync } from 'fs';
import { parser, plugin as tseslintPlugin } from 'typescript-eslint'
import sortKeysCustomOrder from 'eslint-plugin-sort-keys-custom-order'
import * as importPlugin from 'eslint-plugin-import'
import promisePlugin from 'eslint-plugin-promise'
import nodePlugin from 'eslint-plugin-n'
import globals from 'globals'

const props = JSON.parse(readFileSync(new URL('./src/constants/props.json', import.meta.url)))

export default tseslint.config(
  eslint.configs.recommended,
  tseslint.configs.recommended,
  {
    files: ['{src,app}/**/*.{ts,tsx}'],
    ignores: ['dist'],
    languageOptions: {
      parser,
      parserOptions: {
        ecmaFeatures: { jsx: true },
        ecmaVersion: 2024,
        project: './tsconfig.json'
      },
      globals: {
        ...globals.browser
      }
    },
    plugins: {
      '@typescript-eslint': tseslintPlugin,
      import: importPlugin,
      n: nodePlugin,
      promise: promisePlugin,
      'sort-keys-custom-order': sortKeysCustomOrder
    },
    rules: {
      // import
      'import/export': 'error',
      'import/first': 'error',
      'import/no-absolute-path': ['error', { amd: false, commonjs: true, esmodule: true }],
      'import/no-duplicates': 'error',
      'import/no-named-default': 'error',
      'import/no-webpack-loader-syntax': 'error',
      'import/order': ['error', { groups: ['builtin', 'external', 'internal', 'parent', 'sibling', 'index', 'object', 'type'] }],

      // node
      'n/handle-callback-err': ['error', '^(err|error)$'],
      'n/no-callback-literal': 'error',
      'n/no-deprecated-api': 'error',
      'n/no-exports-assign': 'error',
      'n/no-new-require': 'error',
      'n/no-path-concat': 'error',
      'n/process-exit-as-throw': 'error',

      // promise
      'promise/param-names': 'error',

      // sort-keys-custom-order
      'sort-keys-custom-order/object-keys': ['error', { sorting: 'none', orderedKeys: props }]
    }
  }
);