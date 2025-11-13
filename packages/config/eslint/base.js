const { defineConfig } = require('eslint/config')
const configUniverse = require('eslint-config-universe/flat/native')
const pluginJest = require('eslint-plugin-jest')
const pluginTestingLibrary = require('eslint-plugin-testing-library')

module.exports = defineConfig([
  configUniverse,
  {
    files: ['**/*.js', '**/*.ts', '**/*.jsx', '**/*.tsx'],
    languageOptions: {
      parserOptions: {
        ecmaVersion: 'latest',
        sourceType: 'module',
      },
    },
    plugins: {
      jest: pluginJest,
      'testing-library': pluginTestingLibrary,
    },
    rules: {
      'prettier/prettier': 'warn',
      'import/export': 'off',
      'import/namespace': 'off',
      'react-hooks/rules-of-hooks': 'error',
      'react-hooks/exhaustive-deps': [
        'error',
        {
          additionalHooks: '(useAnimatedStyle|useDerivedValue|useAnimatedProps)',
        },
      ],
      'import/order': [
        'warn',
        {
          groups: [['builtin', 'external'], 'internal', 'unknown', ['parent', 'index', 'sibling']],
          'newlines-between': 'always',
          alphabetize: {
            order: 'asc',
            caseInsensitive: true,
          },
        },
      ],
      'no-console': ['error', { allow: ['warn', 'error'] }],
      '@typescript-eslint/no-empty-object-type': 'off',
    },
  },

  // Test files
  {
    files: ['**/__tests__/**/*.[jt]s?(x)', '**/*.{spec,test}.[jt]s?(x)'],
    rules: {
      ...pluginTestingLibrary.configs.react.rules,
      'testing-library/render-result-naming-convention': 'off',
      'testing-library/await-async-queries': 'off',
      'testing-library/prefer-screen-queries': 'off',
      'testing-library/prefer-presence-queries': 'off',
      'testing-library/no-await-sync-events': 'off',
      'testing-library/no-node-access': 'off',
    },
  },
  {
    ignores: [
      'node_modules',
      'package.json',
      '.git',
      'docs',
      '.tmp',
      '.vscode',
      '.github',
      '.expo',
      '.expo-shared',
      'google-services',
      '.vscode',
      'patches',
      'android/*',
      'plugins/*.js',
      '**/__snapshots__/*.*',
      '**/demo-files',
    ],
  },
])
