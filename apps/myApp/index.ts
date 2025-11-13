import '@expo/metro-runtime'
import { LoadSkiaWeb } from '@shopify/react-native-skia/lib/module/web'
import { App } from 'expo-router/build/qualified-entry'
import { renderRootComponent } from 'expo-router/build/renderRootComponent'
import { Platform } from 'react-native'

if (Platform.OS === 'web')
  LoadSkiaWeb({ locateFile: () => '/canvaskit.wasm' }).then(async () => {
    renderRootComponent(App)
  })
else renderRootComponent(App)
