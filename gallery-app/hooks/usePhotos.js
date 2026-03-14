// src/hooks/usePhotos.js
import { useReducer, useEffect, useCallback } from 'react';

const API_URL = 'https://picsum.photos/v2/list?limit=30';

const initialState = {
  photos: [],
  favorites: [],
  loading: false,
  error: null,
  searchTerm: ''
};

function photosReducer(state, action) {
  switch (action.type) {
    case 'FETCH_START':
      return { ...state, loading: true, error: null };

    case 'FETCH_SUCCESS':
      return {
        ...state,
        photos: action.payload,
        loading: false,
        // load favorites from localStorage once when data arrives
        favorites: JSON.parse(localStorage.getItem('favorites') || '[]')
      };

    case 'FETCH_ERROR':
      return { ...state, loading: false, error: action.payload };

    case 'TOGGLE_FAVORITE': {
      const isFavorited = state.favorites.some(
        (fav) => fav.id === action.payload.id
      );

      const newFavorites = isFavorited
        ? state.favorites.filter((fav) => fav.id !== action.payload.id)
        : [...state.favorites, action.payload];

      localStorage.setItem('favorites', JSON.stringify(newFavorites));
      return { ...state, favorites: newFavorites };
    }

    case 'SET_SEARCH':
      return { ...state, searchTerm: action.payload };

    default:
      return state;
  }
}

export const usePhotos = () => {
  const [state, dispatch] = useReducer(photosReducer, initialState);

  const fetchPhotos = useCallback(async () => {
    dispatch({ type: 'FETCH_START' });

    try {
      const response = await fetch(API_URL);
      if (!response.ok) throw new Error('Failed to fetch photos');

      const photos = await response.json();
      dispatch({ type: 'FETCH_SUCCESS', payload: photos });
    } catch (error) {
      dispatch({ type: 'FETCH_ERROR', payload: error.message });
    }
  }, []);

  const toggleFavorite = useCallback((photo) => {
    dispatch({ type: 'TOGGLE_FAVORITE', payload: photo });
  }, []);

  const setSearchTerm = useCallback((term) => {
    dispatch({ type: 'SET_SEARCH', payload: term });
  }, []);

  useEffect(() => {
    fetchPhotos();
  }, [fetchPhotos]);

  const filteredPhotos = state.photos.filter((photo) =>
    photo.author.toLowerCase().includes(state.searchTerm.toLowerCase())
  );

  const isFavorited = (photoId) =>
    state.favorites.some((fav) => fav.id === photoId);

  return {
    photos: filteredPhotos,
    favorites: state.favorites,
    loading: state.loading,
    error: state.error,
    searchTerm: state.searchTerm,
    toggleFavorite,
    setSearchTerm,
    isFavorited,
    refetch: fetchPhotos
  };
};
