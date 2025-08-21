import * as React from 'react'
import { View, ActivityIndicator } from 'react-native'
import { Text } from '@/components/ui/text'
import { API_URL } from '@/lib/constants'
import { fetch } from 'expo/fetch'

type Medida = {
  id: string
  titulo: string
  descripcion: string
  categoria: string
  fecha_creacion: string
}

export default function Screen() {
  const [medidas, setMedidas] = React.useState<Medida[]>([])
  const [loading, setLoading] = React.useState(true)

  React.useEffect(() => {
    async function fetchMedidas() {
      try {
        const response = await fetch(`${API_URL}/medidas`)
        const data = await response.json()
        setMedidas(data)
      } catch (error) {
        console.error('Error fetching servicios:', error)
      } finally {
        setLoading(false)
      }
    }

    fetchMedidas()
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
      <Text className="text-2xl font-semibold">Medidas</Text>
      <View className="flex flex-col gap-4 mt-4">
        {medidas.map(medida => (
          <View key={medida.id} className="bg-card p-4 rounded-lg border border-gray-300">
            <Text className="text-lg font-medium flex-row items-center gap-2">{medida.titulo}</Text>
            <Text className="text-muted-foreground mt-2">{medida.descripcion}</Text>
          </View>
        ))}
      </View>
    </View>
  )
}
