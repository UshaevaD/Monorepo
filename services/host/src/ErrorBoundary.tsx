import React, { Component, ErrorInfo, ReactNode } from 'react'

// Define the props for the ErrorBoundary component
interface ErrorBoundaryProps {
  children?: ReactNode // The child components that the ErrorBoundary will protect
  fallbackUI?: ReactNode // Optional custom fallback UI
}

// Define the state for the ErrorBoundary component
interface ErrorBoundaryState {
  hasError: boolean
  error: Error | null
  errorInfo: ErrorInfo | null
}

class ErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  constructor(props: ErrorBoundaryProps) {
    super(props)
    this.state = {
      hasError: false,
      error: null,
      errorInfo: null
    }
  }

  // This static method is called after a descendant component throws an error.
  // It returns an object to update the state of the error boundary.
  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    // Update state so the next render will show the fallback UI.
    return { hasError: true, error, errorInfo: null }
  }

  // This method is called when an error is caught. Use it for logging errors.
  componentDidCatch(error: Error, errorInfo: ErrorInfo): void {
    // You can log the error to an error reporting service here
    console.error('ErrorBoundary caught an error:', error, errorInfo)
    this.setState({ errorInfo }) // Store errorInfo in state for display if needed
  }

  render(): ReactNode {
    if (this.state.hasError) {
      // You can render any custom fallback UI
      if (this.props.fallbackUI) {
        return this.props.fallbackUI
      }
      return (
        <div style={{ padding: '20px', border: '1px solid red', color: 'red' }}>
          <h2>Something went wrong.</h2>
          <details style={{ whiteSpace: 'pre-wrap' }}>
            {this.state.error && this.state.error.toString()}
            <br />
            {this.state.errorInfo && this.state.errorInfo.componentStack}
          </details>
        </div>
      )
    }

    return this.props.children // Render children normally if no error
  }
}

export default ErrorBoundary
