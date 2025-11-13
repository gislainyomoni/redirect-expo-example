import { useAuthStore } from '@example/infra/auth'
import { Redirect, Stack } from 'expo-router'

export default function RootRoute() {
  const isAuthenticated = useAuthStore((state) => !!state.jwtToken)

  if (isAuthenticated) {
    return <Redirect href="/home" />
  }

  return (
    <>
      <Stack.Screen options={{ headerShown: false }} />
      <Redirect href="/sign-in" />
    </>
  )
}
