import * as React from 'react'
import { View, ActivityIndicator } from 'react-native'
import { Text } from '@/components/ui/text'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { Pressable } from 'react-native'
import { API_URL } from '@/lib/constants'
import { fetch } from 'expo/fetch'
import { useAuth } from '@/context/authContext'
import { useRouter, Link } from 'expo-router'

export default function Screen() {
  const [correo, setCorreo] = React.useState('')
  const [password, setPassword] = React.useState('')
  const [loading, setLoading] = React.useState(false)
  const [error, setError] = React.useState<string | null>(null)
  const { setAuth, token } = useAuth()
  const router = useRouter()

  const onChangeCorreo = (text: string) => setCorreo(text)
  const onChangePassword = (text: string) => setPassword(text)

  const handleLogin = async () => {
    setLoading(true)
    setError(null)
    try {
      const response = await fetch(`${API_URL}/auth/login`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          correo,
          password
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
      console.log('Logged in successfully')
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
    <View className="flex-1 p-6">
      {!token && (
        <View>
          <Text className="text-2xl font-semibold mb-4">Iniciar Sesión</Text>
          {error && <Text className="text-red-500 mb-4">{error}</Text>}
          <View className="flex flex-col gap-4 mb-4">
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
            <View className="flex flex-row gap-2">
              <Text>¿No recuerdas tu contraseña?</Text>
              <Link href="/(auth)/recover-password">
                <Text className="text-primary underline">Recuperar contraseña</Text>
              </Link>
            </View>
            <Button asChild>
              <Pressable onPress={handleLogin}>
                <Text>Iniciar Sesión</Text>
              </Pressable>
            </Button>
          </View>

          <View className="flex flex-row gap-2">
            <Text>¿No tienes cuenta?</Text>
            <Link href="/(auth)/register">
              <Text className="text-primary underline">Registrarse</Text>
            </Link>
          </View>
        </View>
      )}
      {token && (
        <View className="flex flex-col gap-4">
          <Text className="text-2xl">Ya estás dentro!</Text>
          <Link href="/(auth)/change-password" asChild>
            <Button variant="secondary">
              <Text>Cambiar contraseña</Text>
            </Button>
          </Link>
          <Button variant="destructive" asChild>
            <Pressable
              onPress={() => {
                setAuth(null, null)
                router.push('/')
              }}
            >
              <Text>Cerrar Sesión</Text>
            </Pressable>
          </Button>
        </View>
      )}
    </View>
  )
}
