import * as React from 'react'
import { ScrollView, View, ActivityIndicator, Platform, Image } from 'react-native'
import { Text } from '@/components/ui/text'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { Pressable } from 'react-native'
import * as ImagePicker from 'expo-image-picker'
import * as FileSystem from 'expo-file-system'
import { API_URL } from '@/lib/constants'
import { fetch } from 'expo/fetch'
import { useAuth } from '@/context/authContext'
import { useRouter } from 'expo-router'

export default function Screen() {
  const [titulo, setTitulo] = React.useState('')
  const [descripcion, setDescripcion] = React.useState('')
  const [foto, setFoto] = React.useState<string | null>(null)
  const [fotoUri, setFotoUri] = React.useState<string | null>(null)
  const [latitud, setLatitud] = React.useState('0')
  const [longitud, setLongitud] = React.useState('0')
  const [loading, setLoading] = React.useState(false)
  const [error, setError] = React.useState<string | null>(null)
  const { token } = useAuth()
  const router = useRouter()

  const onChangeTitulo = (text: string) => setTitulo(text)
  const onChangeDescripcion = (text: string) => setDescripcion(text)
  const onChangeLatitud = (text: string) => setLatitud(text)
  const onChangeLongitud = (text: string) => setLongitud(text)

  const pickImage = async () => {
    if (Platform.OS !== 'web') {
      const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync()
      if (status !== 'granted') {
        setError('Se requieren permisos para acceder a la galería.')
        return
      }
    }

    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      aspect: [4, 3],
      quality: 1
    })

    if (!result.canceled && result.assets && result.assets.length > 0) {
      const uri = result.assets[0].uri
      setFotoUri(uri)
      const base64 = await FileSystem.readAsStringAsync(uri, { encoding: 'base64' })
      setFoto(`data:image/jpeg;base64,${base64}`)
    }
  }

  const handleCreateReporte = async () => {
    setLoading(true)
    try {
      if (!token) throw new Error('No authentication token available')
      const response = await fetch(`${API_URL}/reportes`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`
        },
        body: JSON.stringify({
          titulo,
          descripcion,
          foto: foto || '',
          latitud: parseFloat(latitud),
          longitud: parseFloat(longitud)
        })
      })
      if (!response.ok) {
        const data = await response.json()
        throw new Error(data.error || 'Failed to create reporte')
      }
      setTitulo('')
      setDescripcion('')
      setFoto(null)
      setFotoUri(null)
      setLatitud('0')
      setLongitud('0')
      router.push('/reportes')
      console.log('Reporte created successfully')
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Error creating reporte. Intenta de nuevo.')
      console.error('Error:', err)
    } finally {
      setLoading(false)
    }
  }

  if (loading) {
    return (
      <View className="flex-1 items-center justify-center">
        <ActivityIndicator size="large" />
      </View>
    )
  }

  return (
    <ScrollView className="flex-1 p-6">
      <Text className="text-2xl font-semibold mb-4">Crear Reporte</Text>
      {error && <Text className="text-red-500 mb-4">{error}</Text>}
      <View className="flex flex-col gap-4">
        <Input
          placeholder="Título"
          value={titulo}
          onChangeText={onChangeTitulo}
          aria-labelledby="tituloLabel"
          aria-errormessage="tituloError"
        />
        <Input
          placeholder="Descripción"
          value={descripcion}
          onChangeText={onChangeDescripcion}
          aria-labelledby="descripcionLabel"
          aria-errormessage="descripcionError"
        />
        <Button variant="secondary" asChild onPress={pickImage}>
          <Pressable>
            <Text>Seleccionar Foto</Text>
          </Pressable>
        </Button>
        {fotoUri && <Image source={{ uri: fotoUri }} className="w-32 h-32 rounded-lg mb-4" />}
        <Input
          placeholder="Latitud"
          value={latitud}
          onChangeText={onChangeLatitud}
          aria-labelledby="latitudLabel"
          aria-errormessage="latitudError"
        />
        <Input
          placeholder="Longitud"
          value={longitud}
          onChangeText={onChangeLongitud}
          aria-labelledby="longitudLabel"
          aria-errormessage="longitudError"
        />
        <Button
          disabled={loading || !titulo || !descripcion || !foto || !latitud || !longitud}
          asChild
        >
          <Pressable
            onPress={handleCreateReporte}
            className="flex-row items-center justify-center gap-2"
          >
            {loading && <ActivityIndicator size="small" color="#fff" />}
            <Text>{loading ? 'Creando Reporte' : 'Crear Reporte'}</Text>
          </Pressable>
        </Button>
      </View>
    </ScrollView>
  )
}
