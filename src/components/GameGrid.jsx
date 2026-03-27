import React from 'react';
import { GameCard } from './GameCard.jsx';
import { EmptyState } from './EmptyState.jsx';

/**
 * GameGrid component rendering a grid of GameCard items.
 */
export function GameGrid({ games, isFiltered }) {
  if (games.length === 0) {
    return <EmptyState isFiltered={isFiltered} />;
  }

  return (
    <section aria-label="ゲーム一覧">
      <ul className="game-grid" role="list">
        {games.map((game) => (
          <li key={game.appid} className="game-grid__item">
            <GameCard game={game} />
          </li>
        ))}
      </ul>
    </section>
  );
}
