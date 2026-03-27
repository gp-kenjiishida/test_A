import React from 'react';

/**
 * ErrorBoundary catches JavaScript errors in the child component tree
 * and displays a fallback UI instead of crashing the whole app.
 */
export class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  componentDidCatch(error, info) {
    console.error('ErrorBoundary caught an error:', error, info);
  }

  handleReset = () => {
    this.setState({ hasError: false, error: null });
  };

  render() {
    if (this.state.hasError) {
      return (
        <div className="error-boundary" role="alert">
          <h2 className="error-boundary__title">エラーが発生しました</h2>
          <p className="error-boundary__message">
            申し訳ありません。予期しないエラーが発生しました。
          </p>
          <button
            type="button"
            className="error-boundary__reset-btn"
            onClick={this.handleReset}
          >
            再試行
          </button>
        </div>
      );
    }

    return this.props.children;
  }
}
