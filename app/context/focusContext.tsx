"use client";

import { RefObject, useRef, createContext, useContext } from "react";

// ContextTYPE
interface ContextType {
  refInput: RefObject<HTMLInputElement | null>;
  inputFocus: () => void;
}

// Creating Context
const FocusContext = createContext<ContextType | null>(null);

// PROVIDER
export function FocusProvider({ children }: { children: React.ReactNode }) {
  //
  //   REF INPUT
  const refInput = useRef<HTMLInputElement>(null);

  // FOCUS FUNCTION
  function inputFocus() {
    refInput.current?.focus();
    window.scrollTo({
      top: 170,
      left: 0,
      behavior: "smooth",
    });
  }

  //
  return (
    <FocusContext.Provider value={{ inputFocus, refInput }}>
      {children}
    </FocusContext.Provider>
  );
}

// USING CONTEXT
export function useFocus() {
  const context = useContext(FocusContext);
  //
  if (!context) {
    throw new Error("useFocus must be used within FocusProvider");
  }

  return context;
}
