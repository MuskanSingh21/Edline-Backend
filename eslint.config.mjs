import eslint from '@eslint/js';
import babelParser from '@babel/eslint-parser';

export default [
  { ignores: ['dist/**'] },
  {
    ...eslint.configs.recommended,
    files: ['**/*.{js,mjs,cjs}'],
  },
  {
    files: ['**/*.ts'],
    languageOptions: {
      parser: babelParser,
      parserOptions: {
        requireConfigFile: false,
        babelOptions: {
          plugins: ['@babel/plugin-syntax-typescript'],
        },
      },
    },
    rules: {
      ...eslint.configs.recommended.rules,
      'no-undef': 'off',
      'no-unused-vars': 'off',
    },
  },
];
