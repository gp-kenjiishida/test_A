import React, { useState } from 'react';

const MAX_VISIBLE_TAGS = 5;
const FALLBACK_IMAGE_URL =
  'data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI0NjAiIGhlaWdodD0iMjE1IiB2aWV3Qm94PSIwIDAgNDYwIDIxNSI+PHJlY3Qgd2lkdGg9IjQ2MCIgaGVpZ2h0PSIyMTUiIGZpbGw9IiMxNjIwMmQiLz48dGV4dCB4PSIyMzAiIHk9IjExMCIgZm9udC1mYW1pbHk9InNhbnMtc2VyaWYiIGZvbnQtc2l6ZT0iMTYiIGZpbGw9IiM0YTZhOGEiIHRleHQtYW5jaG9yPSJtaWRkbGUiPuOCr+OBiuOBqOOCq+ODvOODieOBjOOBguOCiuOBvuOBm+OCk+OBqTwvdGV4dD48L3N2Zz4=';

/**
 * Format a release date string to Japanese locale.
 */
function formatDate(dateString) {
  try {
    const date = new Date(dateString);
    return date.toLocaleDateString('ja-JP', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });
  } catch {
    return dateString;
  }
}

/**
 * GameCard component displaying a single game's information.
 */
export function GameCard({ game }) {
  const [isImageError, setIsImageError] = useState(false);
  const visibleTags = game.tags.slice(0, MAX_VISIBLE_TAGS);

  function handleImageError() {
    setIsImageError(true);
  }

  return (
    <article className="game-card">
      <div className="game-card__image-wrapper">
        <img
          src={isImageError ? FALLBACK_IMAGE_URL : game.headerImage}
          alt={`${game.name} のヘッダー画像`}
          className="game-card__image"
          onError={handleImageError}
          loading="lazy"
          width="460"
          height="215"
        />
      </div>

      <div className="game-card__body">
        <h3 className="game-card__title">{game.name}</h3>

        <ul className="game-card__genres" aria-label="ジャンル" role="list">
          {game.genres.map((genre) => (
            <li key={genre} className="game-card__genre-badge">
              {genre}
            </li>
          ))}
        </ul>

        <p className="game-card__description">{game.description}</p>

        <ul className="game-card__tags" aria-label="タグ" role="list">
          {visibleTags.map((tag) => (
            <li key={tag} className="game-card__tag">
              {tag}
            </li>
          ))}
          {game.tags.length > MAX_VISIBLE_TAGS && (
            <li className="game-card__tag game-card__tag--more">
              +{game.tags.length - MAX_VISIBLE_TAGS}
            </li>
          )}
        </ul>

        <footer className="game-card__footer">
          <span className="game-card__price" aria-label={`価格: ${game.price}`}>
            {game.price}
          </span>
          <time
            className="game-card__date"
            dateTime={game.releaseDate}
            aria-label={`リリース日: ${formatDate(game.releaseDate)}`}
          >
            {formatDate(game.releaseDate)}
          </time>
        </footer>
      </div>
    </article>
  );
}
