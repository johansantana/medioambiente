import * as React from 'react'
import { View, Image, Pressable, Linking } from 'react-native'
import { Text } from '@/components/ui/text'
import { Button } from '@/components/ui/button'

const data = {
  nombre: 'Johan Carlos Santana Laucer',
  imagen: require('../../assets/images/image.png'),
  matricula: '2023-0196',
  telegram: 'https://telegram.me/JCarlos00',
  telefono: '+18293223280'
}

export default function Acerca() {
  const handleOpenTelegram = async () => {
    try {
      await Linking.openURL(data.telegram)
    } catch (e) {
      console.error('No se pudo abrir Telegram:', e)
    }
  }

  const handleCallPhone = async () => {
    try {
      await Linking.openURL(`tel:${data.telefono}`)
    } catch (e) {
      console.error('No se pudo iniciar la llamada:', e)
    }
  }

  return (
    <View className="flex-1 p-6 items-center">
      <Text className="text-xl font-semibold mb-4">Desarrollado por</Text>

      <Image
        source={data.imagen}
        className="w-32 h-32 rounded-full mb-4"
        accessibilityLabel={`Foto de ${data.nombre}`}
      />

      <Text className="text-lg font-medium">{data.nombre}</Text>
      <Text className="text-muted-foreground mb-6">Matrícula: {data.matricula}</Text>

      <View className="flex-row gap-3">
        <Button asChild variant="secondary">
          <Pressable
            onPress={handleCallPhone}
            accessibilityRole="button"
            accessibilityLabel={`Llamar al ${data.telefono}`}
          >
            <Text>Llamar {data.telefono}</Text>
          </Pressable>
        </Button>

        <Button asChild>
          <Pressable
            onPress={handleOpenTelegram}
            accessibilityRole="link"
            accessibilityLabel={`Abrir Telegram de ${data.nombre}`}
          >
            <Text>Telegram</Text>
          </Pressable>
        </Button>
      </View>
    </View>
  )
}
