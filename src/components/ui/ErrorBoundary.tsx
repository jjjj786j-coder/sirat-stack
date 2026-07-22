import React from "react";

type Props = { children: React.ReactNode };

type State = { hasError: boolean; error?: Error };

export default class ErrorBoundary extends React.Component<Props, State> {
  constructor(props: Props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(error: Error) {
    return { hasError: true, error };
  }

  componentDidCatch(error: Error, info: React.ErrorInfo) {
    // Log to console so Vite overlay and terminal capture it
    console.error("ErrorBoundary caught:", error, info);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen flex items-center justify-center p-6 bg-cream">
          <div className="max-w-3xl rounded-xl border border-red-200 bg-white p-6 shadow">
            <h2 className="text-xl font-bold text-red-600">Something went wrong</h2>
            <p className="mt-2 text-sm text-slate-600">An error occurred while rendering the application. Details are logged to the console.</p>
            {this.state.error && (
              <pre className="mt-4 max-h-48 overflow-auto text-xs text-slate-700">{String(this.state.error.stack ?? this.state.error.message)}</pre>
            )}
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}

