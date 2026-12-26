import type { RefObject } from "react";
import { createContext } from "react";

export const ResizableContext = createContext<{
  panelRef: RefObject<HTMLDivElement | null>;
  containerRef: RefObject<HTMLDivElement>;
  scaleFactor: number;
} | null>(null);
