import { useState, useEffect } from 'react'

/**
 * Custom hook to fetch photos from the Picsum Photos API
 * @returns {Object} { photos, loading, error }
 */
export function useFetchPhotos() {
  const [photos, setPhotos] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    const fetchPhotos = async () => {
      try {
        setLoading(true)
        setError(null)
        const response = await fetch('https://picsum.photos/v2/list?limit=30')
        
        if (!response.ok) {
          throw new Error(`Failed to fetch photos: ${response.status}`)
        }
        
        const data = await response.json()
        setPhotos(data)
      } catch (err) {
        setError(err.message || 'Failed to fetch photos')
        setPhotos([])
      } finally {
        setLoading(false)
      }
    }

    fetchPhotos()
  }, [])

  return { photos, loading, error }
}

