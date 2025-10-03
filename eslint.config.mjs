import typescript from '@typescript-eslint/eslint-plugin';
import typescriptParser from '@typescript-eslint/parser';
import eslintConfigPrettier from 'eslint-config-prettier';
import prettierPlugin from 'eslint-plugin-prettier/recommended';
const { configs: typescriptConfigs } = typescript;
/** @type {import('eslint').Linter.Config[]} */
export default [
  {
    files: ['**/*.ts'],
    plugins: {
      '@typescript-eslint': typescript,
      prettier: prettierPlugin,
      eslintConfigPrettier
    },
    languageOptions: {
      parser: typescriptParser,
      parserOptions: {
        ecmaVersion: 'lastest',
        sourceType: 'module'
      }
    },
    rules: {
      ...typescriptConfigs.recommended.rules,
      'no-console': 'warn',
      'eqeqeq': 'warn',
      '@typescript-eslint/explicit-function-return-type': 'off',
      '@typescript-eslint/explicit-module-boundary-types': 'off',
      '@typescript-eslint/interface-name-prefix': 'off',
      '@typescript-eslint/no-explicit-any': 'off',
      "@typescript-eslint/naming-convention": [
        "error",
        {
          selector: "variable",
          format: ["camelCase", "UPPER_CASE"],
        },
      ],
      "no-restricted-imports": ["error", { patterns: [".*"] }],
      curly: "error",
    }
  }
];