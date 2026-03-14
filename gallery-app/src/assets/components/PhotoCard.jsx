// PhotoCard.jsx
import { HeartIcon } from '@radix-ui/react-icons';

const PhotoCard = ({ photo, isFavorited, onToggleFavorite }) => {
  return (
    <div className="group relative bg-white rounded-lg shadow-md overflow-hidden hover:shadow-xl transition-all duration-300">
      <img
        src={photo.download_url}
        alt={photo.author}
        className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-300"
        loading="lazy"
      />
      <div className="p-4">
        <div className="flex items-center justify-between">
          <h3 className="font-semibold text-gray-900 text-sm truncate">
            {photo.author}
          </h3>
          <button
            onClick={() => onToggleFavorite(photo)}
            className="p-2 rounded-full hover:bg-red-50 transition-colors duration-200"
            aria-label={isFavorited ? 'Remove from favorites' : 'Add to favorites'}
          >
            <HeartIcon
              className={
                isFavorited
                  ? 'w-5 h-5 text-red-500'
                  : 'w-5 h-5 text-gray-400 group-hover:text-red-500'
              }
            />
          </button>
        </div>
      </div>
    </div>
  );
};

export default PhotoCard;
