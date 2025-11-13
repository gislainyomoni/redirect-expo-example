const configBase = require('@example/eslint-config/base')
const { defineConfig } = require('eslint/config')

module.exports = defineConfig([
  configBase,
  {
    ignores: ['node_modules', 'package.json', '**/__snapshots__/*.*'],
  },
])
