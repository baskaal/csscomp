/* eslint-disable */
import eslint from '@eslint/js'
import tseslint from 'typescript-eslint'
import perfectionist from 'eslint-plugin-perfectionist'
import neostandard from 'neostandard'
import pluginSortKeysCustomOrder from 'eslint-plugin-sort-keys-custom-order'
import globals from 'globals'

import { PROPS } from './src/constants/props'

export default tseslint.config(
  eslint.configs.recommended,
  tseslint.configs.recommended,
  perfectionist.configs['recommended-natural'],
  ...neostandard(),
  {
    languageOptions: {
      globals: {
        ...globals.browser
      }
    },
    linterOptions: {
      reportUnusedDisableDirectives: false
    },
    plugins: { 'sort-keys-custom-order': pluginSortKeysCustomOrder },
    rules: {
      'no-unused-vars': 'off',
      'perfectionist/sort-objects': 'off',
      'sort-keys-custom-order/object-keys': [
        'error',
        { orderedKeys: PROPS, sorting: 'none' },
      ],
      '@typescript-eslint/no-explicit-any': 'off',
      'no-undef': 'off',
    },
  },
)
