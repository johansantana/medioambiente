import React, { useEffect, useState } from 'react'
import { View, ActivityIndicator } from 'react-native'
import MapView, { Marker } from 'react-native-maps'
import { API_URL } from '@/lib/constants'
import { useAuth } from '@/context/authContext'
import { Text } from '@/components/ui/text'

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
  const [reportes, setReportes] = useState<Reporte[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const { token } = useAuth()

  useEffect(() => {
    async function fetchReportes() {
      try {
        if (!token) throw new Error('Necesitas iniciar sesión para ver los reportes')
        const res = await fetch(`${API_URL}/reportes`, {
          headers: {
            accept: 'application/json',
            Authorization: `Bearer ${token}`
          }
        })
        if (!res.ok) {
          const data = await res.json()
          throw new Error(data.error || 'Error al obtener reportes')
        }
        const data = await res.json()
        setReportes(data)
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Error desconocido')
      } finally {
        setLoading(false)
      }
    }

    fetchReportes()
  }, [token])

  if (loading) {
    return (
      <View className="flex-1 items-center justify-center">
        <ActivityIndicator size="large" />
      </View>
    )
  }

  if (error) {
    return (
      <View className="flex-1 items-center justify-center p-4">
        <Text className="text-red-500">{error}</Text>
      </View>
    )
  }

  return (
    <MapView
      style={{ flex: 1 }}
      initialRegion={{
        latitude: reportes[0]?.latitud || 18.7357, // fallback to DR coords
        longitude: reportes[0]?.longitud || -70.1627,
        latitudeDelta: 2,
        longitudeDelta: 2
      }}
    >
      {reportes.map(reporte => (
        <Marker
          key={reporte.id}
          coordinate={{ latitude: reporte.latitud, longitude: reporte.longitud }}
          title={reporte.titulo}
          description={`Estado: ${reporte.estado}`}
        />
      ))}
    </MapView>
  )
}
