import { Href, router } from 'expo-router'
import { Text, TouchableOpacity, View } from 'react-native'

const tabs = ['home', 'news', 'notifications', 'profile']

const renderItem = (item: string) => {
  return (
    <TouchableOpacity
      key={item}
      onPress={() => {
        router.navigate(`/${item}` as Href)
      }}
    >
      <Text>{item}</Text>
    </TouchableOpacity>
  )
}

export const Navbar = () => {
  return (
    <View
      style={{
        flex: 1,
        paddingHorizontal: 24,
        paddingVertical: 16,
        backgroundColor: 'white',
        justifyContent: 'space-between',
        gap: 48,
        flexDirection: 'row',
      }}
    >
      <View
        style={{ flex: 1, maxWidth: 900, justifyContent: 'space-between', flexDirection: 'row' }}
      >
        {tabs.map(renderItem)}
      </View>
    </View>
  )
}
