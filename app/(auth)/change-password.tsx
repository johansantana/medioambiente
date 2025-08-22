import * as React from 'react'
import { View, ActivityIndicator } from 'react-native'
import { Text } from '@/components/ui/text'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { Pressable } from 'react-native'
import { API_URL } from '@/lib/constants'
import { fetch } from 'expo/fetch'
import { useAuth } from '@/context/authContext'

export default function Screen() {
  const [password, setPassword] = React.useState('')
  const [confirmPassword, setConfirmPassword] = React.useState('')
  const [loading, setLoading] = React.useState(false)
  const [error, setError] = React.useState<string | null>(null)
  const [success, setSuccess] = React.useState<string | null>(null)
  const { token } = useAuth()

  const onChangePassword = (text: string) => setPassword(text)
  const onChangeConfirmPassword = (text: string) => setConfirmPassword(text)

  const handleUpdatePassword = async () => {
    if (password !== confirmPassword) {
      setError('Las contraseñas no coinciden.')
      return
    }
    setLoading(true)
    setError(null)
    setSuccess(null)
    try {
      if (!token) throw new Error('No authentication token available')
      const response = await fetch(`${API_URL}/usuarios`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`
        },
        body: JSON.stringify({
          password
        })
      })
      if (!response.ok) {
        const data = await response.json()
        throw new Error(data.error || 'Failed to update password')
      }
      setSuccess('Actualización de contraseña exitosa')
      setPassword('')
      setConfirmPassword('')
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Error updating password. Intenta de nuevo.')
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
      <Text className="text-2xl font-semibold mb-4">Actualizar Contraseña</Text>
      {error && <Text className="text-red-500 mb-4">{error}</Text>}
      {success && <Text className="text-green-500 mb-4">{success}</Text>}
      <View className="flex flex-col gap-4">
        <Input
          placeholder="Nueva Contraseña"
          value={password}
          onChangeText={onChangePassword}
          aria-labelledby="passwordLabel"
          aria-errormessage="passwordError"
          secureTextEntry
        />
        <Input
          placeholder="Confirmar Contraseña"
          value={confirmPassword}
          onChangeText={onChangeConfirmPassword}
          aria-labelledby="confirmPasswordLabel"
          aria-errormessage="confirmPasswordError"
          secureTextEntry
        />
        <Button asChild>
          <Pressable onPress={handleUpdatePassword} disabled={!password || !confirmPassword}>
            <Text>Actualizar</Text>
          </Pressable>
        </Button>
      </View>
    </View>
  )
}
