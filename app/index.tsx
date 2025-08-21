import * as React from 'react'
import { View, ScrollView } from 'react-native'
import { Text } from '@/components/ui/text'
import { NewCarousel } from '@/components/Carousel'
import { Link } from 'expo-router'
import { ChevronRight } from '@/lib/icons/ChevronRight'
import { Button } from '@/components/ui/button'
import { API_URL } from '@/lib/constants'

type ProtectedArea = {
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
  const [protectedAreas, setProtectedAreas] = React.useState<ProtectedArea[]>([])
  const [loading, setLoading] = React.useState(true)

  React.useEffect(() => {
    async function fetchProtectedAreas() {
      try {
        const response = await fetch(`${API_URL}/areas_protegidas`)
        const data = await response.json()
        setProtectedAreas(data)
      } catch (error) {
        console.error('Error fetching protected areas:', error)
      } finally {
        setLoading(false)
      }
    }

    fetchProtectedAreas()
  }, [])

  return (
    <ScrollView className=" flex-1 flex-col gap-5 p-6 bg-secondary/30">
      <NewCarousel />
      <View className="border flex-1 gap-5 border-gray-300 p-5 mt-5 rounded-xl w-full ">
        <View className="flex gap-3">
          <Text className="text-xl font-semibold">Descubre Áreas protegidas</Text>
          <Text className="text-gray-500">
            Conoce parques nacionales, reservas y monumentos naturales de la República Dominicana.
          </Text>
        </View>
        <View className="flex flex-col gap-4">
          {protectedAreas.slice(0, 3).map(area => {
            return (
              <Button key={area.id} variant="outline" className=" text-left">
                <Text>{area.nombre}</Text>
              </Button>
            )
          })}
          <Link href="/area-protegida" asChild>
            <Button className="self-start">
              <Text>Ver más</Text>
            </Button>
          </Link>
        </View>
      </View>
      <View className="border flex-1 gap-5 border-gray-300 p-5 mt-5 rounded-xl w-full ">
        <View className="flex gap-3">
          <Text className="text-xl font-semibold">Participa</Text>
          <Text className="text-gray-500">
            Reporta daños ambientales, únete a jornadas de limpieza o participa en programas de
            educación.
          </Text>
        </View>
        <View className="flex flex-row flex-wrap gap-4">
          <Link href="/reportar" asChild>
            <Button>
              <Text>Reportar Daño</Text>
            </Button>
          </Link>
          <Link href="/videos" asChild>
            <Button variant="outline">
              <Text>Ver videos</Text>
            </Button>
          </Link>
          <Link href="/servicios" asChild>
            <Button variant="outline">
              <Text>Servicios</Text>
            </Button>
          </Link>
        </View>
      </View>
    </ScrollView>
  )
}
