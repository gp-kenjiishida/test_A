import React, { useEffect, useState } from 'react';
import { SearchBar } from './components/SearchBar.jsx';
import { GenreFilter } from './components/GenreFilter.jsx';
import { GameGrid } from './components/GameGrid.jsx';
import { SearchHistory } from './components/SearchHistory.jsx';
import { ErrorBoundary } from './components/ErrorBoundary.jsx';
import { LoginPage } from './components/LoginPage.jsx';
import { useSearch } from './hooks/useSearch.js';
import { initStorage, getItem, removeItem } from './storage/index.js';
import './App.css';

function App() {
  const [authed, setAuthed] = useState(() => getItem('authed', false) === true);

  useEffect(() => {
    initStorage();
  }, []);

  const {
    query,
    selectedGenres,
    filteredGames,
    searchHistory,
    hasStorageError,
    handleQueryChange,
    toggleGenre,
    clearGenres,
    applyHistoryQuery,
    clearHistory,
    totalCount,
  } = useSearch();

  function handleLogout() {
    removeItem('authed');
    setAuthed(false);
  }

  const isFiltered = query.trim().length > 0 || selectedGenres.size > 0;

  if (!authed) {
    return <LoginPage onLogin={() => setAuthed(true)} />;
  }

  return (
    <div className="app">
      <header className="app-header">
        <div className="app-header__inner">
          <div className="app-header__brand">
            <svg
              className="app-header__logo"
              xmlns="http://www.w3.org/2000/svg"
              width="32"
              height="32"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <rect x="2" y="6" width="20" height="12" rx="2" />
              <path d="M12 12h.01" />
              <path d="M7 12h.01" />
              <path d="M17 12h.01" />
            </svg>
            <h1 className="app-header__title">Steam日本語ゲーム検索</h1>
          </div>
          <p className="app-header__subtitle">
            日本語対応のSteamゲームを検索・探索
          </p>
        </div>
        <button type="button" className="logout-button" onClick={handleLogout}>
          ログアウト
        </button>
      </header>

      <main className="app-main">
        <div className="app-layout">
          <aside className="app-sidebar" aria-label="フィルターと検索履歴">
            <div className="app-sidebar__inner">
              <ErrorBoundary>
                <GenreFilter
                  selectedGenres={selectedGenres}
                  onToggleGenre={toggleGenre}
                  onClearGenres={clearGenres}
                />
              </ErrorBoundary>

              {hasStorageError && (
                <div className="storage-warning" role="alert">
                  <p>
                    検索履歴の保存に失敗しました。ストレージ容量が不足している可能性があります。
                  </p>
                </div>
              )}

              <ErrorBoundary>
                <SearchHistory
                  history={searchHistory}
                  onApply={applyHistoryQuery}
                  onClear={clearHistory}
                />
              </ErrorBoundary>
            </div>
          </aside>

          <div className="app-content">
            <ErrorBoundary>
              <SearchBar
                query={query}
                onQueryChange={handleQueryChange}
              />
            </ErrorBoundary>

            <div className="result-info" aria-live="polite" aria-atomic="true">
              {isFiltered ? (
                <p className="result-info__count">
                  <strong>{filteredGames.length}</strong> 件 / 全{' '}
                  {totalCount} 件
                </p>
              ) : (
                <p className="result-info__count">
                  全 <strong>{totalCount}</strong> 件
                </p>
              )}
            </div>

            <ErrorBoundary>
              <GameGrid games={filteredGames} isFiltered={isFiltered} />
            </ErrorBoundary>
          </div>
        </div>
      </main>

      <footer className="app-footer">
        <p className="app-footer__text">
          ゲーム情報はすべてローカルデータです。外部APIへの通信は行っていません。
        </p>
      </footer>
    </div>
  );
}

export default App;
