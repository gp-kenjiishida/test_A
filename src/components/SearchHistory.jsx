import React from 'react';

/**
 * SearchHistory component displays recent search queries stored in localStorage.
 */
export function SearchHistory({ history, onApply, onClear }) {
  if (!history || history.length === 0) {
    return null;
  }

  return (
    <section className="search-history" aria-label="検索履歴">
      <div className="search-history__header">
        <h2 className="search-history__title">最近の検索</h2>
        <button
          type="button"
          className="search-history__clear-btn"
          onClick={onClear}
        >
          履歴を削除
        </button>
      </div>
      <ul className="search-history__list" role="list">
        {history.map((item) => (
          <li key={item} className="search-history__item">
            <button
              type="button"
              className="search-history__query-btn"
              onClick={() => onApply(item)}
              aria-label={`"${item}" で検索`}
            >
              <span className="search-history__icon" aria-hidden="true">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="14"
                  height="14"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <polyline points="12 8 12 12 14 14" />
                  <path d="M3.05 11a9 9 0 1 0 .5-4.5" />
                  <polyline points="3 3 3 9 9 9" />
                </svg>
              </span>
              {item}
            </button>
          </li>
        ))}
      </ul>
    </section>
  );
}
