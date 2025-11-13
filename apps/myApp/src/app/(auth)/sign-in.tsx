import { signIn } from '@example/infra/auth'
import { Button, View } from 'react-native'

export default function SignInRoute() {
  return (
    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
      <Button title="Sign In" onPress={() => signIn()} />
    </View>
  )
}
