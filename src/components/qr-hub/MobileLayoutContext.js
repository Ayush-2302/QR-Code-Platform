"use client";
import { createContext, useContext } from "react";

const MobileLayoutContext = createContext({
  isEmbedded: false,
});

export const useMobileLayout = () => useContext(MobileLayoutContext);

export default MobileLayoutContext;
