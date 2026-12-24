import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App.jsx';
import './styles.css';

class AppErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch(error) {
    console.error('RASPURNA website render error:', error);
  }

  render() {
    if (this.state.hasError) {
      return (
        <main className="startup-error" role="alert">
          <p className="startup-error__eyebrow">RASPURNA BY PREM & HONEY</p>
          <h1>Something interrupted the experience.</h1>
          <p>Please refresh the page. If you are running the project locally, make sure dependencies are installed and start it with <code>npm run dev</code>.</p>
        </main>
      );
    }
    return this.props.children;
  }
}

const rootElement = document.getElementById('root');
if (rootElement) {
  ReactDOM.createRoot(rootElement).render(
    <React.StrictMode>
      <AppErrorBoundary>
        <App />
      </AppErrorBoundary>
    </React.StrictMode>,
  );
}
