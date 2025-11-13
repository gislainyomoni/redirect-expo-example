import { Stack } from 'expo-router'

const modalOptions = { presentation: 'modal' } as const

const AuthenticatedLayout = () => {
  return (
    <>
      <Stack.Screen options={{ animation: 'none' }} />
      <Stack initialRouteName="(tabs)" screenOptions={{ headerShown: false }}>
        <Stack.Screen name="biometrics" options={modalOptions} />
        <Stack.Screen name="push-notifications" options={modalOptions} />
        <Stack.Screen name="onboarding" options={modalOptions} />
        <Stack.Screen name="accounts/[accountId]/transfer-instructions" options={modalOptions} />
      </Stack>
    </>
  )
}

export default function AppLayout() {
  return <AuthenticatedLayout />
}
