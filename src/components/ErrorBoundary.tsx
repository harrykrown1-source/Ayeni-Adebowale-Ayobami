import React, { Component, ErrorInfo, ReactNode } from "react";
import { AlertTriangle, RefreshCcw } from "lucide-react";

interface Props {
  children: ReactNode;
}

interface State {
  hasError: boolean;
  error: Error | null;
}

export class ErrorBoundary extends Component<Props, State> {
  public state: State = {
    hasError: false,
    error: null,
  };

  public static getDerivedStateFromError(error: Error): State {
    return { hasError: true, error };
  }

  public componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    console.error("Uncaught error:", error, errorInfo);
  }

  public render() {
    if (this.state.hasError) {
      let errorMessage = "An unexpected error occurred.";
      let isFirestoreError = false;

      try {
        // Check if it's our JSON-stringified Firestore error
        const parsed = JSON.parse(this.state.error?.message || "");
        if (parsed.error && parsed.operationType) {
          errorMessage = `Database Error: ${parsed.error}`;
          isFirestoreError = true;
        }
      } catch (e) {
        // Not a JSON error, use the raw message if available
        if (this.state.error?.message) {
          errorMessage = this.state.error.message;
        }
      }

      return (
        <div className="min-h-[400px] flex items-center justify-center p-8">
          <div className="glass-card p-10 max-w-md w-full text-center space-y-6 border-red-500/20">
            <div className="w-16 h-16 rounded-full bg-red-500/10 flex items-center justify-center text-red-500 mx-auto">
              <AlertTriangle size={32} />
            </div>
            <h2 className="text-2xl font-display font-bold text-white">Something went wrong</h2>
            <p className="text-white/60 text-sm leading-relaxed">
              {errorMessage}
            </p>
            {isFirestoreError && (
              <p className="text-[10px] text-white/40 uppercase tracking-widest">
                Please check your internet connection or permissions.
              </p>
            )}
            <button
              onClick={() => window.location.reload()}
              className="btn-primary w-full flex items-center justify-center space-x-2"
            >
              <RefreshCcw size={18} />
              <span>Reload Page</span>
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
