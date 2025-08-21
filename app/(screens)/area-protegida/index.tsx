import * as React from 'react'
import { ScrollView, View, ActivityIndicator, Image } from 'react-native'
import { Text } from '@/components/ui/text'
import { API_URL } from '@/lib/constants'
import { fetch } from 'expo/fetch'
import {
  Card,
  CardHeader,
  CardFooter,
  CardTitle,
  CardDescription,
  CardContent
} from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Link } from 'expo-router'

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
  fecha_creacion: string
}

export default function Screen() {
  const [areasProtegidas, setAreasProtegidas] = React.useState<AreaProtegida[]>([])
  const [loading, setLoading] = React.useState(true)

  React.useEffect(() => {
    async function fetchAreasProtegidas() {
      try {
        const response = await fetch(`${API_URL}/areas_protegidas`)
        const data = await response.json()
        setAreasProtegidas(data)
      } catch (error) {
        console.error('Error fetching areas protegidas:', error)
      } finally {
        setLoading(false)
      }
    }

    fetchAreasProtegidas()
  }, [])

  if (loading) {
    return (
      <View className="flex-1 items-center justify-center">
        <ActivityIndicator size="large" />
      </View>
    )
  }

  return (
    <ScrollView className="flex-1 p-6">
      <View className="flex flex-row items-center justify-between">
        <Text className="text-2xl font-semibold">Áreas Protegidas</Text>
        <Link href="/area-protegida/mapa" asChild>
          <Button variant="secondary">
            <Text>Ver mapa</Text>
          </Button>
        </Link>
      </View>
      <View className="flex flex-col gap-4 mt-4">
        {areasProtegidas.map(area => (
          <Card key={area.id} className="w-full max-w-sm">
            <CardHeader>
              <CardTitle>{area.nombre}</CardTitle>
              <CardDescription>{area.ubicacion}</CardDescription>
            </CardHeader>
            <CardContent>
              <Text>{area.descripcion}</Text>
              {area.imagen && (
                <Image source={{ uri: area.imagen }} className="w-32 h-32 mt-2 rounded-lg" />
              )}
            </CardContent>
            <CardFooter>
              <Text>Area: {area.superficie}</Text>
            </CardFooter>
          </Card>
        ))}
      </View>
    </ScrollView>
  )
}
