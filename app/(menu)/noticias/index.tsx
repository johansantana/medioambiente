import * as React from 'react'
import { View, ActivityIndicator, Pressable } from 'react-native'
import { Text } from '@/components/ui/text'
import { API_URL } from '@/lib/constants'
import { fetch } from 'expo/fetch'
import { Link } from 'expo-router'

type Noticia = {
  id: string
  titulo: string
  resumen: string
  contenido: string
  imagen: string
  fecha: string
  fecha_creacion: string
}

export default function Screen() {
  const [noticias, setNoticias] = React.useState<Noticia[]>([])
  const [loading, setLoading] = React.useState(true)

  React.useEffect(() => {
    async function fetchNoticias() {
      try {
        const response = await fetch(`${API_URL}/noticias`)
        const data = await response.json()
        setNoticias(data)
      } catch (error) {
        console.error('Error fetching noticias:', error)
      } finally {
        setLoading(false)
      }
    }

    fetchNoticias()
  }, [])

  if (loading) {
    return (
      <View className="flex-1 items-center justify-center">
        <ActivityIndicator size="large" />
      </View>
    )
  }
  return (
    <View className="flex-1 p-6">
      <Text className="text-2xl font-semibold">Noticias Ambientales</Text>
      <View className="flex flex-col gap-4 mt-4">
        {noticias.map(noticia => (
          <Link
            withAnchor
            href={{
              pathname: '/noticias/[id]',
              params: {
                id: noticia.id
              }
            }}
            asChild
            key={noticia.id}
          >
            <Pressable className="bg-card p-4 rounded-lg border border-gray-300">
              <Text className="text-lg font-medium flex-row items-center gap-2">
                {noticia.titulo}
              </Text>
              <Text className="text-muted-foreground mt-2">{noticia.resumen}</Text>
            </Pressable>
          </Link>
        ))}
      </View>
    </View>
  )
}
