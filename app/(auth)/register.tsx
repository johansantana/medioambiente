import * as React from 'react'
import { ScrollView, View, ActivityIndicator } from 'react-native'
import { Text } from '@/components/ui/text'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { Pressable } from 'react-native'
import { API_URL } from '@/lib/constants'
import { fetch } from 'expo/fetch'
import { useAuth } from '@/context/authContext'
import { useRouter, Link } from 'expo-router'

export default function Screen() {
  const [cedula, setCedula] = React.useState('')
  const [nombre, setNombre] = React.useState('')
  const [apellido, setApellido] = React.useState('')
  const [correo, setCorreo] = React.useState('')
  const [password, setPassword] = React.useState('')
  const [telefono, setTelefono] = React.useState('')
  const [matricula, setMatricula] = React.useState('')
  const [loading, setLoading] = React.useState(false)
  const [error, setError] = React.useState<string | null>(null)
  const { setAuth } = useAuth()
  const router = useRouter()

  const onChangeCedula = (text: string) => setCedula(text)
  const onChangeNombre = (text: string) => setNombre(text)
  const onChangeApellido = (text: string) => setApellido(text)
  const onChangeCorreo = (text: string) => setCorreo(text)
  const onChangePassword = (text: string) => setPassword(text)
  const onChangeTelefono = (text: string) => setTelefono(text)
  const onChangeMatricula = (text: string) => setMatricula(text)

  const handleRegister = async () => {
    setLoading(true)
    setError(null)
    try {
      const response = await fetch(`${API_URL}/auth/register`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          cedula,
          nombre,
          apellido,
          correo,
          password,
          telefono,
          matricula
        })
      })
      if (!response.ok) {
        const data = await response.json()
        setError(data.error)
        throw new Error('Registration failed')
      }
      const data = await response.json()
      setAuth(data.token, data.usuario)
      router.push('/') // Redirect to main page (adjust path as needed)
      console.log('Registered successfully')
    } catch (err) {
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
      <Text className="text-2xl font-semibold mb-4">Registrarse</Text>
      {error && <Text className="text-red-500 mb-4">{error}</Text>}
      <View className="flex flex-col gap-4 mb-4">
        <Input
          placeholder="Cédula"
          value={cedula}
          onChangeText={onChangeCedula}
          aria-labelledby="cedulaLabel"
          aria-errormessage="cedulaError"
        />
        <Input
          placeholder="Nombre"
          value={nombre}
          onChangeText={onChangeNombre}
          aria-labelledby="nombreLabel"
          aria-errormessage="nombreError"
        />
        <Input
          placeholder="Apellido"
          value={apellido}
          onChangeText={onChangeApellido}
          aria-labelledby="apellidoLabel"
          aria-errormessage="apellidoError"
        />
        <Input
          placeholder="Correo"
          value={correo}
          onChangeText={onChangeCorreo}
          aria-labelledby="correoLabel"
          aria-errormessage="correoError"
        />
        <Input
          placeholder="Contraseña"
          value={password}
          onChangeText={onChangePassword}
          aria-labelledby="passwordLabel"
          aria-errormessage="passwordError"
          secureTextEntry
        />
        <Input
          placeholder="Teléfono"
          value={telefono}
          onChangeText={onChangeTelefono}
          aria-labelledby="telefonoLabel"
          aria-errormessage="telefonoError"
        />
        <Input
          placeholder="Matrícula"
          value={matricula}
          onChangeText={onChangeMatricula}
          aria-labelledby="matriculaLabel"
          aria-errormessage="matriculaError"
        />
        <Button asChild>
          <Pressable onPress={handleRegister}>
            <Text>Registrarse</Text>
          </Pressable>
        </Button>
      </View>
      <View className="flex flex-row gap-2">
        <Text>¿Ya tienes cuenta?</Text>
        <Link href="/(auth)/login">
          <Text className="text-primary underline">Inicia sesión</Text>
        </Link>
      </View>
    </ScrollView>
  )
}
