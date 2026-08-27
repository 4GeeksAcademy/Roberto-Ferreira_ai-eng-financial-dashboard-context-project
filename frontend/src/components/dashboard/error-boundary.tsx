import { Component, type ErrorInfo, type ReactNode } from "react";

interface ErrorBoundaryProps {
  children: ReactNode;
}

interface ErrorBoundaryState {
  hasError: boolean;
  message: string;
}

export class ErrorBoundary extends Component<
  ErrorBoundaryProps,
  ErrorBoundaryState
> {
  state: ErrorBoundaryState = {
    hasError: false,
    message: "",
  };

  static getDerivedStateFromError(error: unknown): ErrorBoundaryState {
    const message =
      error instanceof Error ? error.message : "An unexpected error occurred.";
    return { hasError: true, message };
  }

  componentDidCatch(error: unknown, info: ErrorInfo) {
    console.error("Dashboard error boundary", error, info.componentStack);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="dark min-h-screen bg-background text-foreground">
          <div className="mx-auto max-w-xl px-4 py-16">
            <div
              role="alert"
              className="rounded-xl border border-destructive/30 bg-card p-6 shadow-sm"
            >
              <h1 className="text-lg font-semibold text-foreground">
                Dashboard failed to render
              </h1>
              <p className="mt-2 text-sm text-muted-foreground">
                {this.state.message}
              </p>
              <button
                type="button"
                className="mt-4 rounded-md bg-primary px-3 py-2 text-sm font-medium text-primary-foreground"
                onClick={() => window.location.reload()}
              >
                Reload dashboard
              </button>
            </div>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
