import * as React from 'react'
import { View, ActivityIndicator, Image, Pressable } from 'react-native'
import { Text } from '@/components/ui/text'
import { API_URL } from '@/lib/constants'
import { fetch } from 'expo/fetch'
import { useAuth } from '@/context/authContext'
import { useRouter, useLocalSearchParams, Link } from 'expo-router'
import { Button } from '@/components/ui/button'

type Reporte = {
  id: string
  codigo: string
  titulo: string
  descripcion: string
  foto: string
  latitud: number
  longitud: number
  estado: string
  comentario_ministerio: string
  fecha: string
}

export default function Screen() {
  const [reporte, setReporte] = React.useState<Reporte | null>(null)
  const [loading, setLoading] = React.useState(true)
  const [error, setError] = React.useState<string | null>(null)
  const { token } = useAuth()
  const router = useRouter()
  const { id } = useLocalSearchParams()

  React.useEffect(() => {
    async function fetchReporte() {
      setLoading(true)
      try {
        if (!token) throw new Error('No authentication token available')
        if (!id) throw new Error('No report ID provided')
        const response = await fetch(`${API_URL}/reportes/${id}`, {
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${token}`
          }
        })
        if (!response.ok) {
          const data = await response.json()
          throw new Error(data.error || 'Failed to fetch reporte')
        }
        const data = await response.json()
        setReporte(data)
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Error fetching reporte. Intenta de nuevo.')
        console.error('Error:', err)
      } finally {
        setLoading(false)
      }
    }

    fetchReporte()
  }, [token, id])

  if (loading) {
    return (
      <View className="flex-1 items-center justify-center">
        <ActivityIndicator size="large" />
      </View>
    )
  }

  if (error) {
    return (
      <View className="flex-1 p-6">
        <Text className="text-red-500 mb-4">{error}</Text>
        <Button asChild onPress={() => router.push('/reportes')}>
          <Pressable>
            <Text>Volver a Reportes</Text>
          </Pressable>
        </Button>
      </View>
    )
  }

  if (!reporte) {
    return (
      <View className="flex-1 p-6">
        <Text className="text-red-500 mb-4">Reporte no encontrado</Text>
        <Button asChild onPress={() => router.push('/reportes')}>
          <Pressable>
            <Text>Volver a Reportes</Text>
          </Pressable>
        </Button>
      </View>
    )
  }

  return (
    <View className="flex-1 p-6">
      <Text className="text-2xl font-semibold mb-4">Detalles del Reporte</Text>
      <View className="flex flex-col gap-4">
        <Text>
          <Text className="font-medium">Código:</Text> {reporte.codigo}
        </Text>
        <Text>
          <Text className="font-medium">Fecha:</Text> {new Date(reporte.fecha).toLocaleDateString()}
        </Text>
        <Text>
          <Text className="font-medium">Título:</Text> {reporte.titulo}
        </Text>
        <Text>
          <Text className="font-medium">Descripción:</Text> {reporte.descripcion}
        </Text>
        {reporte.foto && (
          <Image source={{ uri: reporte.foto }} className="w-32 h-32 rounded-lg mb-4" />
        )}
        <Text>
          <Text className="font-medium">Estado:</Text> {reporte.estado}
        </Text>
        <Text>
          <Text className="font-medium">Comentario del Ministerio:</Text>{' '}
          {reporte.comentario_ministerio || 'No disponible'}
        </Text>
        <Link href="/reportes" asChild>
          <Button variant="outline">
            <Text>Volver a Reportes</Text>
          </Button>
        </Link>
      </View>
    </View>
  )
}
