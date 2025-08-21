import * as React from 'react'
import { View, ActivityIndicator } from 'react-native'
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

type Equipo = {
  id: string
  nombre: string
  cargo: string
  departamento: string
  foto: string
  biografia: string
  orden: number
  fecha_creacion: string
}

export default function Screen() {
  const [equipo, setEquipo] = React.useState<Equipo[]>([])
  const [loading, setLoading] = React.useState(true)

  React.useEffect(() => {
    async function fetchEquipo() {
      try {
        const response = await fetch(`${API_URL}/equipo`)
        const data = await response.json()
        setEquipo(data)
      } catch (error) {
        console.error('Error fetching equipo:', error)
      } finally {
        setLoading(false)
      }
    }

    fetchEquipo()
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
      <Text className="text-2xl font-semibold">Equipo</Text>
      <View className="flex flex-col gap-4 mt-4">
        {equipo.map(member => (
          <Card key={member.id} className="w-full max-w-sm">
            <CardHeader>
              <CardTitle>{member.nombre}</CardTitle>
              <CardDescription>
                {member.cargo} - {member.departamento}
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Text>{member.biografia}</Text>
            </CardContent>
          </Card>
        ))}
      </View>
    </View>
  )
}
