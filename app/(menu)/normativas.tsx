import * as React from 'react'
import { View, ActivityIndicator, Pressable, Linking } from 'react-native'
import { Text } from '@/components/ui/text'
import { API_URL } from '@/lib/constants'
import { fetch } from 'expo/fetch'
import { useAuth } from '@/context/authContext'
import { useRouter } from 'expo-router'

type Normativa = {
  id: string
  titulo: string
  tipo: string
  numero: string
  fecha_publicacion: string
  descripcion: string
  url_documento: string
  fecha_creacion: string
}

export default function Screen() {
  const [normativas, setNormativas] = React.useState<Normativa[]>([])
  const [loading, setLoading] = React.useState(true)
  const [error, setError] = React.useState<string | null>(null)
  const { token } = useAuth()
  const router = useRouter()

  React.useEffect(() => {
    setNormativas([])
    setError(null)
    async function fetchNormativas() {
      try {
        if (!token) throw new Error('Tienes que iniciar sesión para ver las normativas')
        const response = await fetch(`${API_URL}/normativas`, {
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${token}`
          }
        })
        if (!response.ok) {
          const data = await response.json()
          throw new Error(data.error || 'Failed to fetch normativas')
        }
        const data = await response.json()
        setNormativas(data)
      } catch (err) {
        setError(
          err instanceof Error ? err.message : 'Error fetching normativas. Intenta de nuevo.'
        )
        console.error('Error:', err)
      } finally {
        setLoading(false)
      }
    }

    fetchNormativas()
  }, [token])

  if (loading) {
    return (
      <View className="flex-1 items-center justify-center">
        <ActivityIndicator size="large" />
      </View>
    )
  }

  return (
    <View className="flex-1 p-6">
      <Text className="text-2xl font-semibold mb-4">Normativas</Text>
      {error && <Text className="text-red-500 mb-4">{error}</Text>}
      <View className="flex flex-col gap-4">
        {normativas.map(normativa => (
          <View key={normativa.id} className="bg-card p-4 rounded-lg border border-gray-300">
            <Text className="text-lg font-medium">{normativa.titulo}</Text>
            <Text className="text-muted-foreground">No. {normativa.numero}</Text>
            <Text className="text-muted-foreground mt-1">Fecha: {normativa.fecha_publicacion}</Text>
            <Text className="mt-2">{normativa.descripcion}</Text>
            <Pressable onPress={() => Linking.openURL(normativa.url_documento)} className="mt-2">
              <Text className="text-blue-500 underline">Ver Documento</Text>
            </Pressable>
          </View>
        ))}
      </View>
    </View>
  )
}
