import { Component } from 'react'

export class ErrorBoundary extends Component {
  constructor(props) {
    super(props)
    this.state = { hasError: false, message: '' }
  }

  static getDerivedStateFromError(error) {
    return {
      hasError: true,
      message: error?.message || 'An unexpected rendering error occurred.',
    }
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="container page-content">
          <div className="status-banner status-error" role="alert">
            <div className="status-text">
              <h2>Something went wrong</h2>
              <p>{this.state.message}</p>
            </div>
            <button
              type="button"
              className="btn-retry"
              onClick={() => this.setState({ hasError: false, message: '' })}
            >
              Recover
            </button>
          </div>
        </div>
      )
    }

    return this.props.children
  }
}
