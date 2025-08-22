# MedioAmbiente

Aplicación móvil construida con Expo + React Native para gestionar reportes y contenidos relacionados con medio ambiente.

## Requisitos

- Node.js (14+)
- pnpm (recomendado, ya que el repositorio contiene `pnpm-lock.yaml`)
- Expo CLI (opcional, `pnpm` scripts usan `expo`)

## Instalación

1. Instala dependencias:

```powershell
pnpm install
```

2. Inicia la aplicación:

```powershell
pnpm start
```

Para ejecutar en Android (dispositivo/emulador):

```powershell
pnpm android
```

## Estructura básica

- `app/` - pantallas y rutas de la aplicación
- `components/` - componentes reutilizables UI
- `assets/` - imágenes y recursos
- `android/` - proyecto nativo Android

## Notas

- Usa PNPM para mantener consistencia con el lockfile.
- Si tienes problemas con dependencias nativas, ejecuta `pnpm install` y luego `pnpm start --clear`.

## Contribuir

Puedes abrir issues o crear PRs para mejoras.

---

Archivo creado automáticamente: README simple en español.
