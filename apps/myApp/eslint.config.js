const configBase = require('@example/eslint-config/base')
const { defineConfig } = require('eslint/config')

module.exports = defineConfig([
  configBase,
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
