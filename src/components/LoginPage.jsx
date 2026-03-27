import React, { useState } from 'react';
import { setItem } from '../storage/index.js';

const CORRECT_ID = 'test';
const CORRECT_PW = 'test';

export function LoginPage({ onLogin }) {
  const [id, setId] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  function handleSubmit(e) {
    e.preventDefault();
    if (id === CORRECT_ID && password === CORRECT_PW) {
      setItem('authed', true);
      onLogin();
    } else {
      setError('IDまたはパスワードが正しくありません。');
    }
  }

  return (
    <div className="login-page">
      <div className="login-card">
        <h1 className="login-title">Steam日本語ゲーム検索</h1>
        <form className="login-form" onSubmit={handleSubmit} noValidate>
          <div className="login-field">
            <label htmlFor="login-id" className="login-label">ID</label>
            <input
              id="login-id"
              type="text"
              className="login-input"
              value={id}
              onChange={(e) => { setId(e.target.value); setError(''); }}
              autoComplete="username"
              required
            />
          </div>
          <div className="login-field">
            <label htmlFor="login-pw" className="login-label">パスワード</label>
            <input
              id="login-pw"
              type="password"
              className="login-input"
              value={password}
              onChange={(e) => { setPassword(e.target.value); setError(''); }}
              autoComplete="current-password"
              required
            />
          </div>
          {error && (
            <p className="login-error" role="alert">{error}</p>
          )}
          <button type="submit" className="login-button">ログイン</button>
        </form>
      </div>
    </div>
  );
}
