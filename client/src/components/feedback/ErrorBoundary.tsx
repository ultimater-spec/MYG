import { Component, type ErrorInfo, type ReactNode } from 'react';
import { Button } from '@/components/ui/Button';

const RELOAD_GUARD_KEY = 'myg_recovery_reload_count';
const MAX_SAFE_RELOADS = 2;

interface Props {
  children: ReactNode;
  /** Change this key (e.g. route pathname) to automatically clear a route error on navigation */
  resetKey?: string;
  /** Layout scope so route errors keep Header/Footer/Cart visible */
  variant?: 'app' | 'page';
}

interface State {
  hasError: boolean;
  error: Error | null;
  componentStack: string | null;
  reloadBlocked: boolean;
}

function getReloadAttempts(): number {
  try {
    const raw = window.sessionStorage.getItem(RELOAD_GUARD_KEY);
    const num = Number(raw);
    return Number.isFinite(num) && num >= 0 ? num : 0;
  } catch {
    return 0;
  }
}

function incrementReloadAttempts(): number {
  const next = getReloadAttempts() + 1;
  try {
    window.sessionStorage.setItem(RELOAD_GUARD_KEY, String(next));
  } catch {
    // Ignore storage restriction
  }
  return next;
}

function resetReloadAttempts(): void {
  try {
    window.sessionStorage.removeItem(RELOAD_GUARD_KEY);
  } catch {
    // Ignore storage restriction
  }
}

export class ErrorBoundary extends Component<Props, State> {
  state: State = {
    hasError: false,
    error: null,
    componentStack: null,
    reloadBlocked: false,
  };

  static getDerivedStateFromError(error: Error): Partial<State> {
    return {
      hasError: true,
      error,
      reloadBlocked: getReloadAttempts() >= MAX_SAFE_RELOADS,
    };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    this.setState({ componentStack: info.componentStack ?? null });
    console.error('[MYG ErrorBoundary] Caught runtime error:', {
      name: error.name,
      message: error.message,
      stack: error.stack,
      componentStack: info.componentStack,
    });
  }

  componentDidUpdate(prevProps: Props) {
    if (this.state.hasError && prevProps.resetKey !== this.props.resetKey) {
      resetReloadAttempts();
      this.setState({
        hasError: false,
        error: null,
        componentStack: null,
        reloadBlocked: false,
      });
    }
  }

  private handleReset = () => {
    resetReloadAttempts();
    this.setState({
      hasError: false,
      error: null,
      componentStack: null,
      reloadBlocked: false,
    });
  };

  private handleGoHome = () => {
    resetReloadAttempts();
    if (this.props.variant === 'page') {
      this.handleReset();
      window.history.pushState({}, '', '/');
      window.dispatchEvent(new PopStateEvent('popstate'));
    } else {
      window.location.assign('/');
    }
  };

  private handleSafeReload = () => {
    const attempts = incrementReloadAttempts();
    if (attempts > MAX_SAFE_RELOADS) {
      this.setState({ reloadBlocked: true });
      return;
    }
    window.location.reload();
  };

  render() {
    if (!this.state.hasError) {
      return this.props.children;
    }

    const isPage = this.props.variant === 'page';

    return (
      <div
        className={`flex flex-col items-center justify-center bg-myg-white px-6 text-center ${
          isPage ? 'min-h-[60vh] py-16' : 'min-h-screen py-12'
        }`}
        role="alert"
      >
        <p className="font-mono text-xs uppercase tracking-[0.16em] text-myg-orange">
          System Recovery
        </p>
        <h1 className="mt-3 font-display text-3xl font-bold text-myg-black">
          Something interrupted this view.
        </h1>
        <p className="mt-2 max-w-md text-sm text-myg-muted">
          Your MYG cart and wishlist remain safely preserved in your browser. Try restoring this
          view or return to the homepage.
        </p>

        {this.state.reloadBlocked && (
          <p className="mt-4 max-w-md border border-myg-orange bg-myg-orange-soft px-4 py-2.5 text-xs text-myg-black">
            Automatic reload paused to prevent a recovery loop. Use &ldquo;Try Again&rdquo; or
            return home without losing saved cart data.
          </p>
        )}

        <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
          <Button variant="primary" onClick={this.handleReset}>
            Try Again
          </Button>
          <Button variant="outline" onClick={this.handleGoHome}>
            Return Home
          </Button>
          {!this.state.reloadBlocked && (
            <Button variant="secondary" onClick={this.handleSafeReload}>
              Reload Page
            </Button>
          )}
        </div>

        {import.meta.env.DEV && this.state.error && (
          <details className="mt-8 w-full max-w-2xl border border-myg-border bg-myg-surface p-4 text-left">
            <summary className="cursor-pointer font-mono text-[11px] font-semibold uppercase tracking-[0.1em] text-myg-black">
              Developer Diagnostics: {this.state.error.name}: {this.state.error.message}
            </summary>
            <pre className="mt-3 max-h-64 overflow-auto whitespace-pre-wrap break-words font-mono text-[11px] leading-relaxed text-myg-black/80">
              {this.state.error.stack}
              {this.state.componentStack ? `\n\nComponent Stack:${this.state.componentStack}` : ''}
            </pre>
          </details>
        )}
      </div>
    );
  }
}
