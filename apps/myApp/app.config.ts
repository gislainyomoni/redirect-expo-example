import { ExpoConfig, ConfigContext } from '@expo/config'

const getAppConfig = (): ExpoConfig => ({
  name: 'expo.redirect.example',
  slug: '',
  owner: '',
  version: '1.0.0',
  orientation: 'portrait',
  scheme: 'expo.redirect.example',
  newArchEnabled: true,
  userInterfaceStyle: 'automatic',
  assetBundlePatterns: ['**/*'],
  web: {
    bundler: 'metro',
    output: 'server',
    favicon: './assets/images/favicon.png',
  },
  experiments: {
    typedRoutes: true,
  },
})

export default ({ config }: ConfigContext): ExpoConfig => {
  return { ...config, ...getAppConfig() }
}
