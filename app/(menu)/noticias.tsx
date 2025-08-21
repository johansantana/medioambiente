import * as React from 'react'
import { View } from 'react-native'
import { Text } from '@/components/ui/text'

export default function AreaProtegida() {
  return (
    <View className="flex-1 p-6">
      <Text className="text-xl font-semibold">Noticias Ambientales (Necesita autenticación)</Text>
    </View>
  )
}
