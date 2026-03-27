import React, { useId } from 'react';

/**
 * SearchBar component for free-text game search.
 */
export function SearchBar({ query, onQueryChange }) {
  const inputId = useId();

  function handleChange(event) {
    onQueryChange(event.target.value);
  }

  function handleClear() {
    onQueryChange('');
  }

  return (
    <div className="search-bar">
      <label htmlFor={inputId} className="search-bar__label">
        ゲームを検索
      </label>
      <div className="search-bar__input-wrapper">
        <span className="search-bar__icon" aria-hidden="true">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <circle cx="11" cy="11" r="8" />
            <line x1="21" y1="21" x2="16.65" y2="16.65" />
          </svg>
        </span>
        <input
          id={inputId}
          type="search"
          className="search-bar__input"
          value={query}
          onChange={handleChange}
          placeholder="タイトル、説明、タグで検索..."
          autoComplete="off"
        />
        {query && (
          <button
            type="button"
            className="search-bar__clear-btn"
            onClick={handleClear}
            aria-label="検索をクリア"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <line x1="18" y1="6" x2="6" y2="18" />
              <line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          </button>
        )}
      </div>
    </div>
  );
}
