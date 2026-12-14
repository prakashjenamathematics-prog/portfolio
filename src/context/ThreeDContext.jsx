import { useEffect, useState } from "react";
import { ThreeDContext } from "./useThreeD";

function detectWebGL() {
  if (typeof window === "undefined") return true;
  try {
    const canvas = document.createElement("canvas");
    return Boolean(
      window.WebGLRenderingContext &&
        (canvas.getContext("webgl2") ||
          canvas.getContext("webgl") ||
          canvas.getContext("experimental-webgl"))
    );
  } catch {
    return false;
  }
}

export function ThreeDProvider({ children }) {
  const [webglSupported] = useState(() => detectWebGL());
  const [is3DEnabled, setIs3DEnabled] = useState(() => {
    if (typeof window === "undefined") return true;
    if (!detectWebGL()) return false;
    try {
      const saved = window.localStorage.getItem("prakash-portfolio-3d-mode");
      if (saved === "lite") return false;
      if (saved === "3d") return true;
    } catch {
      // ignore storage errors
    }
    return true;
  });

  useEffect(() => {
    try {
      window.localStorage.setItem(
        "prakash-portfolio-3d-mode",
        is3DEnabled ? "3d" : "lite"
      );
    } catch {
      // ignore storage errors
    }
  }, [is3DEnabled]);

  const toggle3D = () => {
    if (!webglSupported) return;
    setIs3DEnabled((prev) => !prev);
  };

  return (
    <ThreeDContext.Provider value={{ is3DEnabled, webglSupported, toggle3D }}>
      {children}
    </ThreeDContext.Provider>
  );
}
