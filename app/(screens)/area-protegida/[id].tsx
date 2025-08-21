import * as React from 'react'
import { View } from 'react-native'
import { Text } from '@/components/ui/text'
import { useLocalSearchParams } from 'expo-router'

export default function Screen() {
  const { id } = useLocalSearchParams()
  return (
    <View className="flex-1 p-6">
      <Text className="text-xl font-semibold">area-protegidas/{id}</Text>
    </View>
  )
}
