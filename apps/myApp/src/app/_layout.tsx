import '$shared/styles/global.css'

import { useAuthStore } from '@example/infra/auth'
import { Stack } from 'expo-router'
import { View } from 'react-native'
import { GestureHandlerRootView } from 'react-native-gesture-handler'

import { Navbar } from '$components/navigation'

export const AppLayout = () => {
  const isAuthenticated = useAuthStore((state) => !!state.jwtToken)

  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <View style={{ flex: 1 }}>
        {isAuthenticated && (
          <View style={{ height: 72 }}>
            <Navbar />
          </View>
        )}
        <View style={{ flex: 1 }}>
          <Stack
            screenOptions={{
              headerShown: false,
              contentStyle: {
                backgroundColor: 'white',
              },
              gestureEnabled: false,
            }}
          >
            <Stack.Protected guard={isAuthenticated}>
              <Stack.Screen name="(app)" />
            </Stack.Protected>
            <Stack.Protected guard={!isAuthenticated}>
              <Stack.Screen name="(auth)" />
            </Stack.Protected>
          </Stack>
        </View>
      </View>
    </GestureHandlerRootView>
  )
}

export const unstable_settings = { initialRouteName: 'index' }
export default AppLayout
