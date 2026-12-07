"use client";

import React, { createContext, useContext, useEffect, useState } from "react";

type PrintContext = {
  /** Detailed CV on paper: long role lists instead of one-line descriptions. */
  shouldPrintDetails: boolean;
};

export const PrintContext = createContext<PrintContext | undefined>(undefined);

/**
 * Printing prints the Short CV. `?print=detailed` switches to the Detailed CV;
 * scripts/build-pdfs.mjs uses it to render both PDFs at build time.
 */
export const PrintContextProvider = ({
  children
}: {
  children: React.ReactNode;
}) => {
  const [variant, setVariant] = useState<"short" | "detailed">();

  useEffect(() => {
    const param = new URLSearchParams(window.location.search).get("print");
    setVariant(param === "detailed" ? "detailed" : "short");
  }, []);

  // Set once the variant has rendered; the PDF script waits for it.
  useEffect(() => {
    if (variant) document.documentElement.dataset.printVariant = variant;
  }, [variant]);

  const shouldPrintDetails = variant === "detailed";

  return (
    <PrintContext.Provider value={{ shouldPrintDetails }}>
      {children}
    </PrintContext.Provider>
  );
};

export const usePrintContext = () => {
  const context = useContext(PrintContext);
  if (context === undefined) {
    throw new Error("usePrintContext must be used within a PrintProvider");
  }
  return context;
};
