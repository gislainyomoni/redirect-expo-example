import { Stack, Tabs } from 'expo-router'

export default function TabsLayout() {
  return (
    <>
      <Stack.Screen options={{ animation: 'none' }} />

      <Tabs
        initialRouteName="home"
        screenOptions={{
          headerShown: false,
          tabBarStyle: {
            display: 'none',
          },
        }}
      >
        <Tabs.Screen name="home" />
        <Tabs.Screen name="news" />
        <Tabs.Screen name="notifications" />
        <Tabs.Screen name="profile" />
      </Tabs>
    </>
  )
}
