'use client';

import React, { Component, ErrorInfo, use } from 'react';
import Link from 'next/link';
import CustomCursor from '@/components/ui/CustomCursor';

interface ErrorBoundaryState {
  hasError: boolean;
  error: Error | null;
  errorInfo: ErrorInfo | null;
}

interface ErrorBoundaryProps {
  children: ReactNode;
  fallback?: ReactNode;
  onError?: (error: Error, errorInfo: ErrorInfo) => void;
}

export default class ErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  state: ErrorBoundaryState = {
    hasError: false,
    error: null,
    errorInfo: null,
  };

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return {
      hasError: true,
      error,
      errorInfo: { componentStack: error.stack },
    };
  }

  componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    console.error('ErrorBoundary caught an error:', error, errorInfo);

    if (this.props.onError) {
      this.props.onError(error, errorInfo);
    }
  }

  resetError = () => {
    this.setState({
      hasError: false,
      error: null,
      errorInfo: null,
    });
  };

  render() {
    if (this.state.hasError) {
      if (this.props.fallback) {
        return <>{this.props.fallback}</>;
      }

      return (
        <div className="min-h-screen bg-white text-black font-sans">
          <CustomCursor />

          {/* Navigation */}
          <nav className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-sm border-b border-black/10">
            <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
              <Link href="/" className="text-2xl font-bold tracking-tight">
                ARKETIPO
              </Link>
              <div className="hidden md:flex items-center gap-8">
                <Link href="/projects" className="hover:text-black/70 transition-colors font-medium">
                  Projects
                </Link>
                <Link href="/about" className="hover:text-black/70 transition-colors font-medium">
                  About
                </Link>
                <Link href="/services" className="hover:text-black/70 transition-colors font-medium">
                  Services
                </Link>
                <Link href="/contact" className="hover:text-black/70 transition-colors font-medium">
                  Contact
                </Link>
              </div>
            </div>
          </nav>

          {/* Error Content */}
          <div className="min-h-[80vh] flex items-center justify-center px-6">
            <div className="max-w-2xl text-center">
              {/* Error Icon */}
              <div className="text-8xl mb-8">⚠️</div>

              <h1 className="text-5xl font-light mb-4">Something Went Wrong</h1>

              <p className="text-xl text-black/60 mb-8 leading-relaxed">
                We apologize for the inconvenience. An unexpected error has occurred.
              </p>

              {/* Error Details (Development Only) */}
              {process.env.NODE_ENV === 'development' && this.state.error && (
                <details className="mb-8 text-left">
                  <summary className="cursor-pointer text-sm text-black/50 hover:text-black transition-colors bg-black/5 p-4 rounded">
                    View Error Details
                  </summary>
                  <div className="mt-4 p-6 bg-black/10 rounded overflow-auto max-h-96">
                    <div className="text-xs font-mono text-black/70">
                      <div className="mb-2 font-bold">Error:</div>
                      <div className="mb-4">{this.state.error.toString()}</div>

                      <div className="mb-2 font-bold">Stack Trace:</div>
                      <div className="whitespace-pre-wrap">{this.state.error.stack}</div>
                    </div>
                  </div>
                </details>
              )}

              {/* Action Buttons */}
              <div className="flex flex-col md:flex-row gap-4 justify-center">
                <button
                  onClick={this.resetError}
                  className="inline-flex items-center gap-3 px-8 py-4 bg-black text-white hover:bg-black/80 transition-colors text-lg"
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.586m15.356-2A2.238 2.238 0 013.732 1l3.242-3.242a2.238 2.238 0 01-3.242 1l-3.242 3.242a2.238 2.238 0 01-3.242-1l3.242-3.242a2.238 2.238 0 01-3.242-1l-3.242-3.242a2.238 2.238 0 01-3.242 1z" />
                  </svg>
                  Try Again
                </button>
                <Link
                  href="/"
                  className="inline-flex items-center gap-3 px-8 py-4 border-2 border-black/20 hover:bg-black hover:text-white transition-all text-lg"
                >
                  Go to Home
                </Link>
              </div>

              {/* Additional Help */}
              <div className="mt-12 pt-8 border-t border-black/10">
                <h3 className="text-lg font-semibold mb-4">Still having trouble?</h3>
                <p className="text-black/60 mb-4">
                  Don't worry, our team is here to help you.
                </p>
                <div className="flex gap-4 justify-center">
                  <a
                    href="mailto:support@arketipo.com"
                    className="px-6 py-3 bg-black/5 hover:bg-black/10 transition-colors rounded-lg"
                  >
                    Email Support
                  </a>
                  <Link
                    href="/contact"
                    className="px-6 py-3 bg-black/5 hover:bg-black/10 transition-colors rounded-lg"
                  >
                    Contact Us
                  </Link>
                </div>
              </div>
            </div>
          </div>

          {/* Footer */}
          <footer className="py-12 px-6 border-t border-black/10">
            <div className="max-w-7xl mx-auto text-center text-black/50 text-sm">
              <p>© 2026 Arketipo Design. All rights reserved.</p>
            </div>
          </footer>
        </div>
      );
    }

    return this.props.children;
  }
}

// Hook for error boundaries
export function useErrorBoundary() {
  return use(ErrorBoundaryContext);
}
