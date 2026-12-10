import React, { Component } from 'react';

/* --- ERROR BOUNDARY --- */
export default class ErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  componentDidCatch(error, errorInfo) {
    console.error("Portfolio error:", error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-dvh bg-[#fafafa] text-[#171717] flex items-center justify-center px-6">
          <div className="max-w-md w-full bg-white border border-neutral-200 rounded-xl p-8">
            <h2 className="text-xl font-medium text-neutral-900 mb-2 text-balance">
              Unable to render this view
            </h2>
            <p className="text-sm text-neutral-600 mb-6 leading-relaxed text-pretty">
              An unexpected display issue interrupted this page. Return to the homepage to continue browsing the portfolio.
            </p>
            <button
              type="button"
              onClick={() => (window.location.href = '/')}
              className="inline-flex items-center justify-center h-10 px-5 rounded-lg bg-neutral-900 hover:bg-neutral-800 text-white text-sm font-medium transition-colors duration-150 cursor-pointer"
            >
              Return to Homepage
            </button>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}

