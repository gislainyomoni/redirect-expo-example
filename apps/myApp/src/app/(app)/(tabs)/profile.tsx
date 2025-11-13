import { signOut } from '@example/infra/auth'
import { Button, View } from 'react-native'

export default function ProfileRoute() {
  return (
    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
      <Button title="sign out" onPress={() => signOut()} />
    </View>
  )
}
