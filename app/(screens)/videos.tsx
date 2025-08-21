import * as React from 'react'
import { View, ActivityIndicator, Image, Pressable, Linking } from 'react-native'
import { Text } from '@/components/ui/text'
import { API_URL } from '@/lib/constants'
import { fetch } from 'expo/fetch'

type Video = {
  id: string
  titulo: string
  url: string
  thumbnail: string
  categoria: string
  duracion: string
  fecha_creacion: string
}

export default function Screen() {
  const [videos, setVideos] = React.useState<Video[]>([])
  const [loading, setLoading] = React.useState(true)

  React.useEffect(() => {
    async function fetchVideos() {
      try {
        const response = await fetch(`${API_URL}/videos`)
        const data = await response.json()
        setVideos(data)
      } catch (error) {
        console.error('Error fetching videos:', error)
      } finally {
        setLoading(false)
      }
    }

    fetchVideos()
  }, [])

  const handleOpenVideo = async (url: string) => {
    try {
      await Linking.openURL(url)
    } catch (error) {
      console.error('Error al abrir el video:', error)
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
      <Text className="text-2xl font-semibold">Videos</Text>
      <View className="flex flex-col gap-4 mt-4">
        {videos.map(video => (
          <Pressable
            key={video.id}
            onPress={() => handleOpenVideo(video.url)}
            className="relative rounded-lg overflow-hidden aspect-video"
          >
            <Image source={{ uri: video.thumbnail }} className="w-full h-full" resizeMode="cover" />
            <View className="absolute bottom-0 left-0 right-0 p-4 bg-black/50">
              <Text className="text-white text-lg font-medium">{video.titulo}</Text>
              <Text className="text-white text-sm absolute bottom-4 right-4">{video.duracion}</Text>
            </View>
          </Pressable>
        ))}
      </View>
    </View>
  )
}
