// Learn more https://docs.expo.io/guides/customizing-metro
const { getSentryExpoConfig } = require('@sentry/react-native/metro')
const { withNativeWind } = require('nativewind/metro')

const config = getSentryExpoConfig(__dirname)
config.resolver.sourceExts.push('cjs')

// FIXME: zustand issue https://github.com/expo/expo/issues/30323#issuecomment-2813900851 delete this once upgrading to expo 53
config.resolver.resolveRequest = function packageExportsResolver(context, moduleImport, platform) {
  // only needed for web bundle, can be removed once zustand and uuid handle package:exports
  if (/^(zustand|uuid)(\/|$)/.test(moduleImport)) {
    return context.resolveRequest(
      {
        ...context,
        unstable_conditionNames: ['browser', 'require', 'react-native'],
      },
      moduleImport,
      platform
    )
  }

  // Fall back to normal resolution
  return context.resolveRequest(context, moduleImport, platform)
}

module.exports = withNativeWind(config, { input: './src/shared/styles/global.css' })
