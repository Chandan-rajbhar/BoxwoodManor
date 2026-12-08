import React from 'react';
import { ErrorFallback } from '../molecules/ErrorFallback';

/**
 * React Error Boundary preventing unhandled render errors from showing blank screens.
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
    if (import.meta.env.DEV) {
      console.error('Boxwood Manor ErrorBoundary caught:', error, info);
    }
  }

  handleReset = () => {
    this.setState({ hasError: false, error: null });
    this.props.onReset?.();
  };

  render() {
    if (this.state.hasError) {
      return (
        <div className="px-page-margin pt-8 pb-6">
          <ErrorFallback
            title="Unable to render this view"
            message={
              this.state.error?.message ||
              'An unexpected error occurred while displaying this page.'
            }
            onRetry={this.handleReset}
            onHome={() => {
              this.setState({ hasError: false, error: null });
              this.props.onHome?.();
            }}
          />
        </div>
      );
    }

    return this.props.children;
  }
}
