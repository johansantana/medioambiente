import * as React from 'react'
import { View, ScrollView } from 'react-native'
import { Text } from '@/components/ui/text'
import { NewCarousel } from '@/components/Carousel'
import { Link } from 'expo-router'
import { ChevronRight } from '@/lib/icons/ChevronRight'
import { Button } from '@/components/ui/button'

const ProtectedAreas = [
  {
    id: '000001',
    nombre: 'Parque Nacional Los Haitises',
    tipo: 'parque_nacional',
    descripcion:
      'Uno de los parques nacionales más importantes del país, caracterizado por sus mogotes y su rica biodiversidad.',
    ubicacion: 'Samaná, Monte Plata y Hato Mayor',
    superficie: '1,600 km²',
    imagen: 'https://ejemplo.com/haitises.jpg',
    latitud: 19.0667,
    longitud: -69.5,
    fecha_creacion: '2025-01-15 10:00:00'
  },
  {
    id: '000002',
    nombre: 'Reserva Científica Ébano Verde',
    tipo: 'reserva_cientifica',
    descripcion:
      'Protege bosques nublados y especies endémicas como el ébano verde, árbol emblemático en peligro de extinción.',
    ubicacion: 'Cordillera Central, La Vega',
    superficie: '23.1 km²',
    imagen: 'https://ejemplo.com/ebano-verde.jpg',
    latitud: 19.05,
    longitud: -70.5167,
    fecha_creacion: '2025-01-15 10:00:00'
  },
  {
    id: '000003',
    nombre: 'Santuario de Mamíferos Marinos Bancos de la Plata y Navidad',
    tipo: 'santuario_marino',
    descripcion:
      'Área de reproducción de ballenas jorobadas, donde miles de estos cetáceos llegan cada año entre diciembre y marzo.',
    ubicacion: 'Océano Atlántico Norte',
    superficie: '19,438 km²',
    imagen: 'https://ejemplo.com/santuario-ballenas.jpg',
    latitud: 20,
    longitud: -69.5,
    fecha_creacion: '2025-01-15 10:00:00'
  }
]

export default function Screen() {
  return (
    <ScrollView className=" flex-1 flex-col gap-5 p-6 bg-secondary/30">
      <NewCarousel />
      <View className="border flex-1 gap-5 border-gray-300 p-5 mt-5 rounded-xl w-full ">
        <View className="flex gap-3">
          <Text className="text-xl font-semibold">Descubre Áreas protegidas</Text>
          <Text className="text-gray-500">
            Conoce parques nacionales, reservas y monumentos naturales de la República Dominicana.
          </Text>
        </View>
        <View className="flex flex-col gap-4">
          {ProtectedAreas.slice(0, 3).map(area => {
            return (
              <Link
                key={area.id}
                href={{
                  pathname: '/area-protegida/[id]',
                  params: { id: area.id }
                }}
                asChild
              >
                <Button variant="outline" className=" text-left">
                  <Text>{area.nombre}</Text>
                </Button>
              </Link>
            )
          })}
          <Link href="/area-protegida" asChild>
            <Button className="self-start">
              <Text>Ver más</Text>
            </Button>
          </Link>
        </View>
      </View>
      <View className="border flex-1 gap-5 border-gray-300 p-5 mt-5 rounded-xl w-full ">
        <View className="flex gap-3">
          <Text className="text-xl font-semibold">Participa</Text>
          <Text className="text-gray-500">
            Reporta daños ambientales, únete a jornadas de limpieza o participa en programas de
            educación.
          </Text>
        </View>
        <View className="flex flex-row flex-wrap gap-4">
          <Link href="/reportar" asChild>
            <Button>
              <Text>Reportar Daño</Text>
            </Button>
          </Link>
          <Link href="/videos" asChild>
            <Button variant="outline">
              <Text>Ver videos</Text>
            </Button>
          </Link>
          <Link href="/servicios" asChild>
            <Button variant="outline">
              <Text>Servicios</Text>
            </Button>
          </Link>
        </View>
      </View>
    </ScrollView>
  )
}
