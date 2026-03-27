import React from 'react';
import { extractAllGenres } from '../hooks/useSearch.js';

const ALL_GENRES = extractAllGenres();

/**
 * GenreFilter component for filtering games by genre.
 */
export function GenreFilter({ selectedGenres, onToggleGenre, onClearGenres }) {
  const hasActiveFilters = selectedGenres.size > 0;

  return (
    <section className="genre-filter" aria-label="ジャンルフィルター">
      <div className="genre-filter__header">
        <h2 className="genre-filter__title">ジャンル</h2>
        {hasActiveFilters && (
          <button
            type="button"
            className="genre-filter__clear-btn"
            onClick={onClearGenres}
          >
            クリア
          </button>
        )}
      </div>
      <ul className="genre-filter__list" role="list">
        {ALL_GENRES.map((genre) => {
          const isSelected = selectedGenres.has(genre);
          return (
            <li key={genre} className="genre-filter__item">
              <button
                type="button"
                className={`genre-filter__tag${isSelected ? ' genre-filter__tag--active' : ''}`}
                onClick={() => onToggleGenre(genre)}
                aria-pressed={isSelected}
              >
                {genre}
              </button>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
