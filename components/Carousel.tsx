import * as React from 'react'
import { View, Dimensions, Image } from 'react-native'
import { useSharedValue } from 'react-native-reanimated'
import Carousel, { Pagination, ICarouselInstance } from 'react-native-reanimated-carousel'
import { Text } from './ui/text'
import { Button } from './ui/button'
import { Link } from 'expo-router'

const data = [
  {
    image:
      'https://ambiente.gob.do/app/uploads/2022/11/Bosque-Nublado-Zapoten-Miguel-Landestoy-1030x687.jpg',
    title: 'Protege nuestros bosques',
    description: 'La conservación es tarea de todos.'
  },
  {
    image: 'https://arquitexto.com/wp-content/uploads/2025/02/DX7C9510-Playa-Fronton.jpg',
    title: 'Cuida nuestras costas',
    description: 'Di NO al plástico de un solo uso.'
  },
  {
    image: 'https://listindiario.com/files/og_thumbnail/uploads/2022/04/26/6430016da49e8.jpeg',
    title: 'Biodiversidad única',
    description: 'Protejamos nuestras especies endémicas.'
  }
]
const width = Dimensions.get('window').width

export function NewCarousel() {
  const ref = React.useRef<ICarouselInstance>(null)
  const progress = useSharedValue<number>(0)

  const onPressPagination = (index: number) => {
    ref.current?.scrollTo({
      /**
       * Calculate the difference between the current index and the target index
       * to ensure that the carousel scrolls to the nearest index
       */
      count: index - progress.value,
      animated: true
    })
  }

  return (
    <View className="flex-1">
      <Carousel
        ref={ref}
        width={width - 40}
        height={width * 0.75}
        data={data}
        onProgressChange={progress}
        autoPlay={true}
        autoPlayInterval={3000}
        renderItem={({ index }) => (
          // Slide item styled like the attached design
          <View className="relative w-full h-full overflow-hidden rounded-xl">
            <Image src={data[index].image} className="absolute inset-0 w-full h-full" />
            {/* Dark overlay for better text contrast */}
            <View className="absolute inset-0 bg-black/40" />

            {/* Content */}
            <View className="absolute left-5 right-5 bottom-6 gap-2">
              <Text className="text-white text-xl native:text-3xl font-extrabold">
                {data[index].title}
              </Text>
              <Text className="text-white/90 text-base">{data[index].description}</Text>
              <View className="flex-row items-center gap-3 mt-3">
                <Link href="/voluntariado" asChild>
                  <Button>
                    <Text className="font-semibold">Únete al Voluntariado</Text>
                  </Button>
                </Link>
                <Link href="/medidas-ambientales" asChild>
                  <Button variant="outline">
                    <Text className="font-semibold">Aprende más</Text>
                  </Button>
                </Link>
              </View>
            </View>
          </View>
        )}
      />

      <Pagination.Basic
        progress={progress}
        data={data}
        dotStyle={{ backgroundColor: 'rgba(0,0,0,0.2)', borderRadius: 50 }}
        containerStyle={{ gap: 5, marginTop: 10 }}
        onPress={onPressPagination}
      />
    </View>
  )
}
