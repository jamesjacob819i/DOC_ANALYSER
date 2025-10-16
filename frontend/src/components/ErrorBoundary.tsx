'use client';

import React, { Component, ReactNode } from 'react';
import { AlertTriangle, RefreshCw } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

interface Props {
  children: ReactNode;
  fallback?: ReactNode;
}

interface State {
  hasError: boolean;
  error?: Error;
}

export default class ErrorBoundary extends Component<Props, State> {
  constructor(props: Props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(error: Error): State {
    return { hasError: true, error };
  }

  componentDidCatch(error: Error, errorInfo: React.ErrorInfo) {
    console.error('Error caught by boundary:', error, errorInfo);
  }

  handleReset = () => {
    this.setState({ hasError: false, error: undefined });
  };

  render() {
    if (this.state.hasError) {
      if (this.props.fallback) {
        return this.props.fallback;
      }

      return (
        <div className="min-h-screen bg-app-light-yellow flex items-center justify-center p-4">
          <Card className="max-w-md w-full bg-white border-red-200 border-2">
            <CardHeader className="text-center">
              <CardTitle className="text-red-600 flex items-center justify-center space-x-2">
                <AlertTriangle className="h-6 w-6" />
                <span>Something Went Wrong</span>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="text-center">
                <p className="text-app-black/70 mb-4">
                  An unexpected error occurred in the application.
                </p>
                
                {process.env.NODE_ENV === 'development' && this.state.error && (
                  <div className="text-left bg-red-50 border border-red-200 rounded p-3 mb-4">
                    <p className="text-xs text-red-600 font-mono">
                      {this.state.error.message}
                    </p>
                  </div>
                )}
                
                <Button
                  onClick={this.handleReset}
                  className="bg-app-purple hover:bg-app-purple/90 text-app-light-yellow"
                >
                  <RefreshCw className="h-4 w-4 mr-2" />
                  Try Again
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      );
    }

    return this.props.children;
  }
}