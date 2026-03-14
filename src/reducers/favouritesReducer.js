/**
 * Reducer for managing favourites state
 * @param {Array} state - Current favourites array (photo IDs)
 * @param {Object} action - Action object with type and payload
 * @returns {Array} New favourites array
 */
export function favouritesReducer(state, action) {
  switch (action.type) {
    case 'TOGGLE_FAVOURITE':
      const photoId = action.payload
      if (state.includes(photoId)) {
        // Remove from favourites
        return state.filter(id => id !== photoId)
      } else {
        // Add to favourites
        return [...state, photoId]
      }
    case 'LOAD_FAVOURITES':
      // Load favourites from localStorage
      return action.payload || []
    default:
      return state
  }
}

/**
 * Load favourites from localStorage
 * @returns {Array} Array of favourite photo IDs
 */
export function loadFavouritesFromStorage() {
  try {
    const stored = localStorage.getItem('favourites')
    return stored ? JSON.parse(stored) : []
  } catch (error) {
    console.error('Error loading favourites from localStorage:', error)
    return []
  }
}

/**
 * Save favourites to localStorage
 * @param {Array} favourites - Array of favourite photo IDs
 */
export function saveFavouritesToStorage(favourites) {
  try {
    localStorage.setItem('favourites', JSON.stringify(favourites))
  } catch (error) {
    console.error('Error saving favourites to localStorage:', error)
  }
}

