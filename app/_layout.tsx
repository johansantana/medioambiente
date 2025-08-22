import '@/global.css'

import { DarkTheme, DefaultTheme, Theme, ThemeProvider } from '@react-navigation/native'
import { StatusBar } from 'expo-status-bar'
import * as React from 'react'
import { Appearance, Platform, View } from 'react-native'
import { NAV_THEME } from '@/lib/constants'
import { useColorScheme } from '@/lib/useColorScheme'
import { PortalHost } from '@rn-primitives/portal'
import { setAndroidNavigationBar } from '@/lib/android-navigation-bar'
import { MenuButton } from '@/components/MenuButton'
import { GestureHandlerRootView } from 'react-native-gesture-handler'
import { Drawer } from 'expo-router/drawer'
import { ShieldCheck } from '@/lib/icons/ShieldCheck'
import { AuthProvider, useAuth } from '@/context/authContext'

const LIGHT_THEME: Theme = {
  ...DefaultTheme,
  colors: NAV_THEME.light
}
const DARK_THEME: Theme = {
  ...DarkTheme,
  colors: NAV_THEME.dark
}

export {
  // Catch any errors thrown by the Layout component.
  ErrorBoundary
} from 'expo-router'

const usePlatformSpecificSetup = Platform.select({
  web: useSetWebBackgroundClassName,
  android: useSetAndroidNavigationBar,
  default: noop
})

export default function RootLayout() {
  usePlatformSpecificSetup()
  const { isDarkColorScheme, setColorScheme } = useColorScheme()
  setColorScheme('light')
  const { token } = useAuth()

  return (
    <GestureHandlerRootView>
      <ThemeProvider value={isDarkColorScheme ? DARK_THEME : LIGHT_THEME}>
        <StatusBar style={isDarkColorScheme ? 'light' : 'dark'} />
        <AuthProvider>
          <Drawer
            screenOptions={{
              headerTitle: 'Medio Ambiente RD',
              headerLeft: () => <ShieldCheck className="text-primary ml-4" />,
              headerRight: () => <MenuButton />
            }}
          >
            <Drawer.Screen name="index" options={{ title: 'Inicio' }} />
            <Drawer.Screen
              name="(auth)/login"
              options={{
                title: 'Iniciar Sesión'
              }}
            />
            <Drawer.Screen
              name="(menu)/noticias/index"
              options={{ title: 'Noticias Ambientales' }}
            />
            <Drawer.Screen name="(menu)/equipo" options={{ title: 'Equipo' }} />
            <Drawer.Screen name="(menu)/nosotros" options={{ title: 'Sobre nosotros' }} />
            <Drawer.Screen name="(menu)/acerca" options={{ title: 'Acerca de' }} />
            <Drawer.Screen
              name="(menu)/normativas"
              options={{
                title: 'Normativas Ambientales'
              }}
            />
            {/* hidden screen from drawer */}
            <Drawer.Screen
              name="(auth)/register"
              options={{ drawerItemStyle: { display: 'none' } }}
            />
            <Drawer.Screen
              name="(screens)/videos"
              options={{ drawerItemStyle: { display: 'none' } }}
            />
            <Drawer.Screen
              name="(screens)/reportar"
              options={{ drawerItemStyle: { display: 'none' } }}
            />
            <Drawer.Screen
              name="(screens)/servicios"
              options={{ drawerItemStyle: { display: 'none' } }}
            />
            <Drawer.Screen
              name="(screens)/voluntariado"
              options={{ drawerItemStyle: { display: 'none' } }}
            />
            <Drawer.Screen
              name="(screens)/medidas-ambientales"
              options={{ drawerItemStyle: { display: 'none' } }}
            />
            <Drawer.Screen
              name="(screens)/area-protegida/index"
              options={{ drawerItemStyle: { display: 'none' } }}
            />
            <Drawer.Screen
              name="(screens)/area-protegida/[id]"
              options={{ drawerItemStyle: { display: 'none' } }}
            />
            <Drawer.Screen
              name="(menu)/noticias/[id]"
              options={{ drawerItemStyle: { display: 'none' } }}
            />
            <Drawer.Screen
              name="(screens)/area-protegida/mapa"
              options={{ drawerItemStyle: { display: 'none' } }}
            />
            <Drawer.Screen
              name="(screens)/reportes/index"
              options={{ drawerItemStyle: { display: 'none' } }}
            />
            <Drawer.Screen
              name="(screens)/reportes/mapa"
              options={{ drawerItemStyle: { display: 'none' } }}
            />
            <Drawer.Screen
              name="(screens)/reportes/create"
              options={{ drawerItemStyle: { display: 'none' } }}
            />
            <Drawer.Screen
              name="(screens)/reportes/[id]"
              options={{ drawerItemStyle: { display: 'none' } }}
            />
            <Drawer.Screen
              name="(auth)/recover-password"
              options={{ drawerItemStyle: { display: 'none' } }}
            />
            <Drawer.Screen
              name="(auth)/change-password"
              options={{ drawerItemStyle: { display: 'none' } }}
            />
            <Drawer.Screen name="+not-found" options={{ drawerItemStyle: { display: 'none' } }} />
          </Drawer>
        </AuthProvider>
        <PortalHost />
      </ThemeProvider>
    </GestureHandlerRootView>
  )
}

const useIsomorphicLayoutEffect =
  Platform.OS === 'web' && typeof window === 'undefined' ? React.useEffect : React.useLayoutEffect

function useSetWebBackgroundClassName() {
  useIsomorphicLayoutEffect(() => {
    // Adds the background color to the html element to prevent white background on overscroll.
    document.documentElement.classList.add('bg-background')
  }, [])
}

function useSetAndroidNavigationBar() {
  React.useLayoutEffect(() => {
    setAndroidNavigationBar(Appearance.getColorScheme() ?? 'light')
  }, [])
}

function noop() {}
