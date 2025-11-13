const { defineConfig } = require('eslint/config')

const configBase = require('./base')

module.exports = defineConfig([
  configBase,
  {
    ignores: ['node_modules', 'package.json'],
  },
])
