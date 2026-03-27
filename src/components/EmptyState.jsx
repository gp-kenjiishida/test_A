import React from 'react';

/**
 * EmptyState component shown when no games match the current filters.
 */
export function EmptyState({ isFiltered }) {
  return (
    <div className="empty-state" role="status" aria-live="polite">
      <span className="empty-state__icon" aria-hidden="true">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="64"
          height="64"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <circle cx="11" cy="11" r="8" />
          <line x1="21" y1="21" x2="16.65" y2="16.65" />
        </svg>
      </span>
      {isFiltered ? (
        <>
          <p className="empty-state__message">
            検索条件に一致するゲームが見つかりませんでした。
          </p>
          <p className="empty-state__hint">
            別のキーワードを試すか、ジャンルフィルターを変更してみてください。
          </p>
        </>
      ) : (
        <p className="empty-state__message">ゲームが登録されていません。</p>
      )}
    </div>
  );
}
