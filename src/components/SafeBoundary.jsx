import { Component } from 'react';

/**
 * Lightweight safety boundary for optional animated decorative widgets.
 * If an animation or visual enhancement ever fails on an older mobile WebView
 * or browser, it fails silently (rendering `fallback`) instead of crashing the page.
 */
export default class SafeBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return this.props.fallback ?? null;
    }
    return this.props.children;
  }
}
