import { useAuthStore } from '@example/infra/auth'
import { Redirect, Stack } from 'expo-router'

export default function AuthLayout() {
  const isAuthenticated = useAuthStore((state) => !!state.jwtToken)

  if (isAuthenticated) return <Redirect href="/" />

  return (
    <>
      <Stack.Screen options={{ animation: 'none' }} />
      <Stack screenOptions={{ headerShown: false }} />
    </>
  )
}
