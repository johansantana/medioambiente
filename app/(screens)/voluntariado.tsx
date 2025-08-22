import * as React from 'react'
import { View, ActivityIndicator } from 'react-native'
import { Text } from '@/components/ui/text'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { Pressable } from 'react-native'
import { API_URL } from '@/lib/constants'
import { fetch } from 'expo/fetch'

export default function Screen() {
  const [cedula, setCedula] = React.useState('')
  const [nombre, setNombre] = React.useState('')
  const [apellido, setApellido] = React.useState('')
  const [correo, setCorreo] = React.useState('')
  const [password, setPassword] = React.useState('')
  const [telefono, setTelefono] = React.useState('')
  const [loading, setLoading] = React.useState(false)
  const [error, setError] = React.useState<string | null>(null)
  const [success, setSuccess] = React.useState<string | null>(null)

  const onChangeCedula = (text: string) => setCedula(text)
  const onChangeNombre = (text: string) => setNombre(text)
  const onChangeApellido = (text: string) => setApellido(text)
  const onChangeCorreo = (text: string) => setCorreo(text)
  const onChangePassword = (text: string) => setPassword(text)
  const onChangeTelefono = (text: string) => setTelefono(text)

  const handleSubmit = async () => {
    setLoading(true)
    setError(null)
    setSuccess(null)
    try {
      const response = await fetch(`${API_URL}/voluntarios`, {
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
          telefono
        })
      })
      if (!response.ok) throw new Error('Failed to register volunteer')
      setSuccess('¡Registro exitoso! Gracias por unirte como voluntario.')
      setCedula('')
      setNombre('')
      setApellido('')
      setCorreo('')
      setPassword('')
      setTelefono('')
    } catch (err) {
      setError('Error registrando al voluntario, por favor intenta de nuevo.')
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
      <Text className="text-2xl font-semibold mb-3">Registro de Voluntario</Text>
      <Text className="mb-4 text-gray-500">
        Requisitos: ser mayor de 18 años, compromiso y disponibilidad para actividades.
      </Text>
      {error && <Text className="text-red-500 mb-4">{error}</Text>}
      {success && <Text className="text-green-500 mb-4">{success}</Text>}
      <View className="flex flex-col gap-4">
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
        <Button asChild>
          <Pressable onPress={handleSubmit}>
            <Text>Registrarse</Text>
          </Pressable>
        </Button>
      </View>
    </View>
  )
}
