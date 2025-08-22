import * as React from 'react'
import { View, ActivityIndicator } from 'react-native'
import { Text } from '@/components/ui/text'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { Pressable } from 'react-native'
import { API_URL } from '@/lib/constants'
import { fetch } from 'expo/fetch'

export default function Screen() {
  const [correo, setCorreo] = React.useState('')
  const [codigo, setCodigo] = React.useState('')
  const [nuevaPassword, setNuevaPassword] = React.useState('')
  const [confirmPassword, setConfirmPassword] = React.useState('')
  const [mensaje, setMensaje] = React.useState<string | null>(null)
  const [loading, setLoading] = React.useState(false)
  const [error, setError] = React.useState<string | null>(null)
  const [step, setStep] = React.useState<'initial' | 'reset'>('initial')
  const [isRecoverButtonDisabled, setIsRecoverButtonDisabled] = React.useState(false)

  const onChangeCorreo = (text: string) => setCorreo(text)
  const onChangeCodigo = (text: string) => setCodigo(text)
  const onChangeNuevaPassword = (text: string) => setNuevaPassword(text)
  const onChangeConfirmPassword = (text: string) => setConfirmPassword(text)

  const handleRecover = async () => {
    setLoading(true)
    setError(null)
    try {
      const response = await fetch(`${API_URL}/auth/recover`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ correo })
      })
      if (!response.ok) {
        const data = await response.json()
        throw new Error(data.error || 'Failed to request recovery')
      }
      const data = await response.json()
      setMensaje(data.mensaje)
      setStep('reset')
      setIsRecoverButtonDisabled(true)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Error requesting recovery. Intenta de nuevo.')
      console.error('Error:', err)
    } finally {
      setLoading(false)
    }
  }

  const handleReset = async () => {
    if (nuevaPassword !== confirmPassword) {
      setError('Las contraseñas no coinciden.')
      return
    }
    setLoading(true)
    setError(null)
    try {
      const response = await fetch(`${API_URL}/auth/reset`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          correo,
          codigo,
          nueva_password: nuevaPassword
        })
      })
      if (!response.ok) {
        const data = await response.json()
        throw new Error(data.error || 'Failed to reset password')
      }
      setCorreo('')
      setCodigo('')
      setNuevaPassword('')
      setConfirmPassword('')
      setMensaje(null)
      setStep('initial')
      setError(null)
      console.log('Password reset successfully')
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Error resetting password. Intenta de nuevo.')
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
      <Text className="text-2xl font-semibold mb-4">Recuperar Contraseña</Text>
      {error && <Text className="text-red-500 mb-4">{error}</Text>}
      {mensaje && <Text className="text-green-500 mb-4">{mensaje}</Text>}
      <View className="flex flex-col gap-4">
        <Input
          placeholder="Correo"
          value={correo}
          onChangeText={onChangeCorreo}
          aria-labelledby="correoLabel"
          aria-errormessage="correoError"
          editable={!isRecoverButtonDisabled}
        />
        <Button asChild disabled={isRecoverButtonDisabled}>
          <Pressable onPress={handleRecover}>
            <Text>Solicitar Recuperación</Text>
          </Pressable>
        </Button>
        {step === 'reset' && (
          <>
            <Input
              placeholder="Código"
              value={codigo}
              onChangeText={onChangeCodigo}
              aria-labelledby="codigoLabel"
              aria-errormessage="codigoError"
            />
            <Input
              placeholder="Nueva Contraseña"
              value={nuevaPassword}
              onChangeText={onChangeNuevaPassword}
              aria-labelledby="nuevaPasswordLabel"
              aria-errormessage="nuevaPasswordError"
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
              <Pressable
                onPress={handleReset}
                disabled={!codigo || !nuevaPassword || !confirmPassword}
              >
                <Text>Restablecer Contraseña</Text>
              </Pressable>
            </Button>
            {nuevaPassword && confirmPassword && nuevaPassword === confirmPassword && (
              <Text className="text-green-500">Contraseña actualizada</Text>
            )}
          </>
        )}
      </View>
    </View>
  )
}
