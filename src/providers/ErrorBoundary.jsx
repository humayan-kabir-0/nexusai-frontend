import { Component } from "react";

/**
 * ErrorBoundary — catches render-time errors and renders a fallback UI.
 *
 * Ref: Engineering Reference → 9.0 → Fault Isolation
 *
 * Usage:
 *   <ErrorBoundary>
 *     <SomeSection />
 *   </ErrorBoundary>
 */
export class ErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  componentDidCatch(error, errorInfo) {
    // In production: send to your error tracking service (Sentry, Datadog, etc.)
    if (import.meta.env.DEV) {
      console.error("[ErrorBoundary] Uncaught error:", error, errorInfo);
    }
  }

  render() {
    if (this.state.hasError) {
      if (this.props.fallback) {
        return this.props.fallback;
      }

      return (
        <div
          className="flex items-center justify-center min-h-[200px] rounded-2xl border border-red-500/20 bg-red-500/5 p-8"
          role="alert"
        >
          <div className="text-center">
            <p className="font-mono text-sm text-red-400 mb-2">
              Component error
            </p>
            <p className="text-xs text-white/30 font-heading max-w-xs">
              Something went wrong rendering this section. Reload the page or
              contact support if this persists.
            </p>
            <button
              onClick={() => this.setState({ hasError: false, error: null })}
              className="mt-4 text-xs text-accent hover:text-accent-2 underline underline-offset-4 transition-colors"
            >
              Try again
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
