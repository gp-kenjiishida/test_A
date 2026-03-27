import { useState, useEffect, useCallback, useRef } from 'react';
import gamesData from '../data/games.json';
import { useLocalStorage } from './useLocalStorage.js';

const MAX_HISTORY_ITEMS = 10;
const DEBOUNCE_DELAY = 300;

/**
 * Normalize a string for search comparison (lowercase, trim).
 */
function normalize(str) {
  return str.toLowerCase().trim();
}

/**
 * Check if a game matches the search query.
 */
function gameMatchesQuery(game, query) {
  if (!query) return true;
  const normalizedQuery = normalize(query);
  const searchableText = [
    game.name,
    game.description,
    ...game.tags,
    ...game.genres,
  ]
    .join(' ')
    .toLowerCase();
  return searchableText.includes(normalizedQuery);
}

/**
 * Check if a game matches the selected genres.
 * An empty selectedGenres set means "all genres".
 */
function gameMatchesGenres(game, selectedGenres) {
  if (selectedGenres.size === 0) return true;
  return game.genres.some((genre) => selectedGenres.has(genre));
}

/**
 * Extract all unique genres from the games dataset.
 */
export function extractAllGenres() {
  const genreSet = new Set();
  gamesData.forEach((game) => {
    game.genres.forEach((genre) => genreSet.add(genre));
  });
  return Array.from(genreSet).sort();
}

/**
 * Custom hook for searching and filtering games.
 */
export function useSearch() {
  const [rawQuery, setRawQuery] = useState('');
  const [debouncedQuery, setDebouncedQuery] = useState('');
  const [selectedGenres, setSelectedGenres] = useState(new Set());
  const [searchHistory, setSearchHistory, hasStorageError] = useLocalStorage(
    'searchHistory',
    []
  );

  const debounceTimer = useRef(null);

  // Debounce the search query
  useEffect(() => {
    if (debounceTimer.current) {
      clearTimeout(debounceTimer.current);
    }
    debounceTimer.current = setTimeout(() => {
      setDebouncedQuery(rawQuery);
    }, DEBOUNCE_DELAY);

    return () => {
      if (debounceTimer.current) {
        clearTimeout(debounceTimer.current);
      }
    };
  }, [rawQuery]);

  // Save search query to history when debouncedQuery changes and is non-empty
  useEffect(() => {
    const trimmed = debouncedQuery.trim();
    if (!trimmed) return;

    setSearchHistory((prevHistory) => {
      const filtered = (prevHistory || []).filter((item) => item !== trimmed);
      const updated = [trimmed, ...filtered].slice(0, MAX_HISTORY_ITEMS);
      return updated;
    });
  }, [debouncedQuery, setSearchHistory]);

  const filteredGames = gamesData.filter(
    (game) =>
      gameMatchesQuery(game, debouncedQuery) &&
      gameMatchesGenres(game, selectedGenres)
  );

  const handleQueryChange = useCallback((query) => {
    setRawQuery(query);
  }, []);

  const toggleGenre = useCallback((genre) => {
    setSelectedGenres((prev) => {
      const next = new Set(prev);
      if (next.has(genre)) {
        next.delete(genre);
      } else {
        next.add(genre);
      }
      return next;
    });
  }, []);

  const clearGenres = useCallback(() => {
    setSelectedGenres(new Set());
  }, []);

  const applyHistoryQuery = useCallback((query) => {
    setRawQuery(query);
    setDebouncedQuery(query);
  }, []);

  const clearHistory = useCallback(() => {
    setSearchHistory([]);
  }, [setSearchHistory]);

  return {
    query: rawQuery,
    selectedGenres,
    filteredGames,
    searchHistory: searchHistory || [],
    hasStorageError,
    handleQueryChange,
    toggleGenre,
    clearGenres,
    applyHistoryQuery,
    clearHistory,
    totalCount: gamesData.length,
  };
}
