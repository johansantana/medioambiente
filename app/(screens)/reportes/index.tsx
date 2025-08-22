import * as React from 'react'
import { View, ActivityIndicator, ScrollView, RefreshControl, Pressable } from 'react-native'
import { Text } from '@/components/ui/text'
import { API_URL } from '@/lib/constants'
import { fetch } from 'expo/fetch'
import { useAuth } from '@/context/authContext'
import { Link } from 'expo-router'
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
  const [reportes, setReportes] = React.useState<Reporte[]>([])
  const [loading, setLoading] = React.useState(true)
  const [refreshing, setRefreshing] = React.useState(false)
  const [error, setError] = React.useState<string | null>(null)
  const { token } = useAuth()

  const fetchReportes = React.useCallback(async () => {
    try {
      if (!token) throw new Error('Necesitas iniciar sesión para ver los reportes')
      const response = await fetch(`${API_URL}/reportes`, {
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`
        }
      })
      if (!response.ok) {
        const data = await response.json()
        throw new Error(data.error || 'Failed to fetch reportes')
      }
      const data = await response.json()
      setReportes(data)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Error fetching reportes. Intenta de nuevo.')
      console.error('Error:', err)
    } finally {
      setLoading(false)
      setRefreshing(false)
    }
  }, [token])

  React.useEffect(() => {
    fetchReportes()
  }, [fetchReportes])

  const onRefresh = React.useCallback(() => {
    setRefreshing(true)
    fetchReportes()
  }, [fetchReportes])

  if (loading) {
    return (
      <View className="flex-1 items-center justify-center">
        <ActivityIndicator size="large" />
      </View>
    )
  }

  return (
    <ScrollView
      className="flex-1 p-6"
      refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} />}
    >
      <View className="flex flex-row justify-between items-center mb-4">
        <Text className="text-2xl font-semibold ">Reportes</Text>
        {token && (
          <Link href="/reportes/create" asChild>
            <Button>
              <Text>Crear reporte</Text>
            </Button>
          </Link>
        )}
      </View>
      {error && <Text className="text-red-500 mb-4">{error}</Text>}
      <View className="flex flex-col gap-4">
        {token && reportes.length === 0 ? (
          <View className="bg-card p-4 rounded-lg border border-gray-300">
            <Text className="text-lg font-medium">No tienes reportes creados.</Text>
            <Text className="text-muted-foreground">Crea un nuevo reporte para empezar.</Text>
          </View>
        ) : (
          reportes.map(reporte => (
            <Link
              key={reporte.id}
              href={{
                pathname: '/reportes/[id]',
                params: { id: reporte.id }
              }}
              asChild
            >
              <Pressable className="bg-card p-4 rounded-lg border border-gray-300">
                <Text className="text-lg font-medium">{reporte.titulo}</Text>
                <Text className="text-muted-foreground">Estado: {reporte.estado}</Text>
              </Pressable>
            </Link>
          ))
        )}
        {reportes.length !== 0 && token && (
          <View>
            <Link href="/reportes/mapa">
              <Text className="text-lg font-medium text-primary underline">
                Ver mapa de reportes
              </Text>
            </Link>
          </View>
        )}
      </View>
    </ScrollView>
  )
}
