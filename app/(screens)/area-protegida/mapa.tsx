import React, { useEffect, useState } from 'react'
import { View, ActivityIndicator } from 'react-native'
import MapView, { Marker } from 'react-native-maps'
import { API_URL } from '@/lib/constants'

type AreaProtegida = {
  id: string
  nombre: string
  tipo: string
  descripcion: string
  ubicacion: string
  superficie: string
  imagen: string
  latitud: number
  longitud: number
}

export default function Screen() {
  const [areas, setAreas] = useState<AreaProtegida[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    async function fetchAreas() {
      try {
        const response = await fetch(`${API_URL}/areas_protegidas`)
        if (!response.ok) throw new Error('Error fetching áreas protegidas')
        const data = await response.json()
        setAreas(data)
      } catch (err) {
        console.error('Error cargando áreas:', err)
      } finally {
        setLoading(false)
      }
    }

    fetchAreas()
  }, [])

  if (loading) {
    return (
      <View className="flex-1 items-center justify-center">
        <ActivityIndicator size="large" />
      </View>
    )
  }

  return (
    <MapView
      style={{ flex: 1 }}
      initialRegion={{
        latitude: areas.length > 0 ? areas[0].latitud : 18.5, // fallback RD
        longitude: areas.length > 0 ? areas[0].longitud : -69.9,
        latitudeDelta: 2, // zoom nivel país
        longitudeDelta: 2
      }}
    >
      {areas.map(area => (
        <Marker
          key={area.id}
          coordinate={{ latitude: area.latitud, longitude: area.longitud }}
          title={area.nombre}
          description={area.descripcion}
        />
      ))}
    </MapView>
  )
}
