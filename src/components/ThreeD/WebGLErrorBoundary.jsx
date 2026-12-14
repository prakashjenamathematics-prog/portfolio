import { Component } from "react";

export default class WebGLErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return (
        this.props.fallback || (
          <div className="glass-subpanel flex h-full min-h-[260px] w-full flex-col items-center justify-center rounded-2xl p-6 text-center">
            <p className="font-serif text-base font-bold text-[#171312]">
              3D WebGL View Unavailable
            </p>
            <p className="mt-1.5 max-w-xs text-xs leading-5 text-[#5C534C]">
              Hardware acceleration is disabled or unsupported in this browser.
              Switch to Lite Mode in the top bar for the clean frosted-glass
              architectural view.
            </p>
          </div>
        )
      );
    }
    return this.props.children;
  }
}
