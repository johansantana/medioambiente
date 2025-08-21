import * as React from 'react'
import { View, ActivityIndicator } from 'react-native'
import { Text } from '@/components/ui/text'
import { useLocalSearchParams } from 'expo-router'
import { API_URL } from '@/lib/constants'

type Noticia = {
  id: string
  titulo: string
  contenido: string
  fecha_creacion: string
}

export default function Screen() {
  const { id } = useLocalSearchParams()
  const [noticia, setNoticia] = React.useState<Noticia | null>(null)
  const [loading, setLoading] = React.useState(true)

  React.useEffect(() => {
    async function fetchNoticia() {
      try {
        const response = await fetch(`${API_URL}/noticias/${id}`)
        const data = await response.json()
        setNoticia(data)
      } catch (error) {
        console.error('Error fetching noticia:', error)
      } finally {
        setLoading(false)
      }
    }

    fetchNoticia()
  }, [id])

  if (loading) {
    return (
      <View className="flex-1 items-center justify-center">
        <ActivityIndicator size="large" />
      </View>
    )
  }

  if (!noticia) {
    return (
      <View className="flex-1 p-6">
        <Text className="text-xl text-center">No se encontró la noticia</Text>
      </View>
    )
  }

  return (
    <View className="flex-1 p-6">
      <Text className="text-2xl font-bold mb-4">{noticia.titulo}</Text>
      <Text className="text-base leading-relaxed">{noticia.contenido}</Text>
    </View>
  )
}
