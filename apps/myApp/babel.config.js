module.exports = function (api) {
  api.cache(true)
  return {
    presets: [
      ['babel-preset-expo', { jsxImportSource: 'nativewind', worklets: false }],
      'nativewind/babel',
    ],
    plugins: ['@babel/plugin-proposal-export-namespace-from', 'react-native-worklets/plugin'],
  }
}
