import { usePhotos } from '../hooks/usePhotos';
import SearchBar from './assets/components/SearchBar';
import PhotoGrid from './assets/components/PhotoGrid';
import './index.css';
function App() {
  const {
    photos,
    loading,
    error,
    searchTerm,
    toggleFavorite,
    setSearchTerm,
    isFavorited,
  } = usePhotos();

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50 py-8 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-gray-900 to-gray-700 bg-clip-text text-transparent mb-4">
            Photo Gallery
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Discover amazing photos from around the world. Search by author and save your
            favorites!
          </p>
        </div>

        {/* Search */}
        <SearchBar searchTerm={searchTerm} onSearchChange={setSearchTerm} />

        {/* Content */}
        <div className="max-w-6xl mx-auto">
          {loading ? (
            // Loading spinner
            <div className="flex flex-col items-center justify-center py-20">
              <div className="spinner"></div>
              <span className="mt-3 text-lg text-gray-600">Loading photos...</span>
            </div>
          ) : error ? (
            // Error state
            <div className="text-center py-12">
              <div className="bg-red-50 border border-red-200 rounded-lg p-8 max-w-md mx-auto">
                <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <svg
                    className="w-8 h-8 text-red-500"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"
                    />
                  </svg>
                </div>
                <h3 className="text-lg font-semibold text-red-800 mb-2">
                  Failed to load photos
                </h3>
                <p className="text-red-700 mb-4">{error}</p>
                <button
                  onClick={() => window.location.reload()}
                  className="bg-red-500 hover:bg-red-600 text-white px-6 py-2 rounded-lg font-medium transition-colors"
                >
                  Try Again
                </button>
              </div>
            </div>
          ) : (
            // Photos grid
            <PhotoGrid
              photos={photos}
              isFavorited={isFavorited}
              onToggleFavorite={toggleFavorite}
            />
          )}
        </div>
      </div>
    </div>
  );
}

export default App;