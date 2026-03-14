import { useState, useEffect, useReducer, useCallback, useMemo } from 'react'
import { useFetchPhotos } from '../hooks/useFetchPhotos'
import { favouritesReducer, loadFavouritesFromStorage, saveFavouritesToStorage } from '../reducers/favouritesReducer'

export default function Gallery() {
  const { photos, loading, error } = useFetchPhotos()
  const [searchTerm, setSearchTerm] = useState('')
  
  // Initialize favourites from localStorage
  const [favourites, dispatch] = useReducer(favouritesReducer, [])

  // Load favourites from localStorage on mount
  useEffect(() => {
    const storedFavourites = loadFavouritesFromStorage()
    dispatch({ type: 'LOAD_FAVOURITES', payload: storedFavourites })
  }, [])

  // Save favourites to localStorage whenever favourites change
  useEffect(() => {
    saveFavouritesToStorage(favourites)
  }, [favourites])

  // useCallback: Memoize the search handler to prevent unnecessary re-renders
  // This ensures the handler reference stays stable unless dependencies change
  const handleSearchChange = useCallback((e) => {
    setSearchTerm(e.target.value)
  }, [])

  // useMemo: Memoize the filtered photos list to avoid recalculating on every render
  // Only recalculates when photos or searchTerm changes
  const filteredPhotos = useMemo(() => {
    if (!searchTerm.trim()) {
      return photos
    }
    return photos.filter(photo =>
      photo.author.toLowerCase().includes(searchTerm.toLowerCase())
    )
  }, [photos, searchTerm])

  const toggleFavourite = (photoId) => {
    dispatch({ type: 'TOGGLE_FAVOURITE', payload: photoId })
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="flex flex-col items-center gap-4">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
          <p className="text-gray-600">Loading photos...</p>
        </div>
      </div>
    )
  }

  if (error) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="bg-red-50 border border-red-200 rounded-lg p-6 max-w-md">
          <h2 className="text-red-800 font-semibold text-lg mb-2">Error</h2>
          <p className="text-red-600">{error}</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8 px-4">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-3xl font-bold text-gray-900 mb-8 text-center">
          Photo Gallery
        </h1>

        {/* Search Input */}
        <div className="mb-8">
          <input
            type="text"
            placeholder="Search by author name..."
            value={searchTerm}
            onChange={handleSearchChange}
            className="w-full max-w-md mx-auto block px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
        </div>

        {/* Photo Grid */}
        {filteredPhotos.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-gray-600 text-lg">No photos found matching your search.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {filteredPhotos.map((photo) => {
              const isFavourite = favourites.includes(photo.id)
              return (
                <div
                  key={photo.id}
                  className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow"
                >
                  <div className="relative">
                    <img
                      src={`https://picsum.photos/id/${photo.id}/400/300`}
                      alt={`Photo by ${photo.author}`}
                      className="w-full h-48 object-cover"
                    />
                    <button
                      onClick={() => toggleFavourite(photo.id)}
                      className="absolute top-2 right-2 p-2 bg-white rounded-full shadow-md hover:bg-gray-100 transition-colors"
                      aria-label={isFavourite ? 'Remove from favourites' : 'Add to favourites'}
                    >
                      <svg
                        className={`w-6 h-6 ${isFavourite ? 'text-red-500 fill-current' : 'text-gray-400'}`}
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                        xmlns="http://www.w3.org/2000/svg"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"
                        />
                      </svg>
                    </button>
                  </div>
                  <div className="p-4">
                    <p className="text-gray-800 font-medium">{photo.author}</p>
                  </div>
                </div>
              )
            })}
          </div>
        )}
      </div>
    </div>
  )
}

