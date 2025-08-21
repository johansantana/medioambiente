import * as React from 'react'
import { Button } from '@/components/ui/button'
import { Menu } from '@/lib/icons/Menu'
import { useNavigation } from '@react-navigation/native'

export function MenuButton() {
  const navigation = useNavigation<any>()

  return (
    <Button
      variant="ghost"
      onPress={() => {
        if (typeof navigation?.toggleDrawer === 'function') {
          navigation.toggleDrawer()
        } else if (typeof navigation?.openDrawer === 'function') {
          navigation.openDrawer()
        }
      }}
      accessibilityLabel="Abrir menú"
      accessibilityRole="button"
    >
      <Menu className="text-foreground" />
    </Button>
  )
}
