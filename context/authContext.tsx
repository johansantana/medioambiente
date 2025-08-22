// app/context/AuthContext.tsx
import * as React from 'react'

const AuthContext = React.createContext<{
  token: string | null
  user: {
    id: string
    cedula: string
    nombre: string
    apellido: string
    correo: string
    telefono: string
  } | null
  setAuth: (token: string | null, user: any) => void
}>({
  token: null,
  user: null,
  setAuth: () => {}
})

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [auth, setAuthState] = React.useState<{
    token: string | null
    user: {
      id: string
      cedula: string
      nombre: string
      apellido: string
      correo: string
      telefono: string
    } | null
  }>({ token: null, user: null })

  const setAuth = (token: string | null, user: any) => {
    setAuthState({ token, user })
  }

  return <AuthContext.Provider value={{ ...auth, setAuth }}>{children}</AuthContext.Provider>
}

export const useAuth = () => React.useContext(AuthContext)
