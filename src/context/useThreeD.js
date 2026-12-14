import { createContext, useContext } from "react";

export const ThreeDContext = createContext({
  is3DEnabled: true,
  webglSupported: true,
  toggle3D: () => {},
});

export function useThreeD() {
  return useContext(ThreeDContext);
}
