import * as React from 'react'
import { View, ActivityIndicator } from 'react-native'
import { Text } from '@/components/ui/text'
import { API_URL } from '@/lib/constants'
import { fetch } from 'expo/fetch'

type Servicio = {
  id: string
  nombre: string
  descripcion: string
  icono: string
  fecha_creacion: string
}

export default function Screen() {
  const [servicios, setServicios] = React.useState<Servicio[]>([])
  const [loading, setLoading] = React.useState(true)

  React.useEffect(() => {
    async function fetchServicios() {
      try {
        const response = await fetch(`${API_URL}/servicios`)
        const data = await response.json()
        setServicios(data)
      } catch (error) {
        console.error('Error fetching servicios:', error)
      } finally {
        setLoading(false)
      }
    }

    fetchServicios()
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
      <Text className="text-2xl font-semibold">Servicios</Text>
      <View className="flex flex-col gap-4 mt-4">
        {servicios.map(servicio => (
          <View key={servicio.id} className="bg-card p-4 rounded-lg border border-gray-300">
            <Text className="text-lg font-medium flex-row items-center gap-2">
              {servicio.icono} {servicio.nombre}
            </Text>
            <Text className="text-muted-foreground mt-2">{servicio.descripcion}</Text>
          </View>
        ))}
      </View>
    </View>
  )
}
