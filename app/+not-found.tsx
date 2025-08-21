import { Link, Stack } from 'expo-router'
import { View } from 'react-native'
import { Text } from '@/components/ui/text'

export default function NotFoundScreen() {
  return (
    <>
      <Stack.Screen options={{ title: 'Oops!' }} />
      <View>
        <Text>Esta pantalla no existe.</Text>

        <Link href="/">
          <Text>Vuelve al inicio!</Text>
        </Link>
      </View>
    </>
  )
}
