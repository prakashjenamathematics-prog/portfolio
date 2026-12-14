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
          <div className="flex h-full min-h-[260px] w-full flex-col items-center justify-center rounded-lg border border-[#E2A03F]/25 bg-[#141118] p-6 text-center">
            <p className="font-mono-tech text-xs uppercase tracking-wider text-[#E2A03F]">
              3D WebGL Unavailable
            </p>
            <p className="mt-2 max-w-sm text-sm text-[#C5BEB2]">
              Your browser or GPU paused WebGL rendering. Switch to Lite mode or
              inspect the schematic view.
            </p>
          </div>
        )
      );
    }
    return this.props.children;
  }
}
