"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState
} from "react";

type PrintContext = {
  shouldPrintDetails: boolean;
  /** Opens the browser's print dialog, where the CV can be saved as PDF. */
  printCv: (detailed: boolean) => void;
};

export const PrintContext = createContext<PrintContext | undefined>(undefined);

export const PrintContextProvider = ({
  children
}: {
  children: React.ReactNode;
}) => {
  const [shouldPrintDetails, setShouldPrintDetails] = useState(true);

  // Ctrl/⌘+P without the menu always prints the detailed CV.
  useEffect(() => {
    const reset = () => setShouldPrintDetails(true);
    window.addEventListener("afterprint", reset);
    return () => window.removeEventListener("afterprint", reset);
  }, []);

  const printCv = useCallback((detailed: boolean) => {
    setShouldPrintDetails(detailed);
    // Let React commit the variant and any closing dialog animate out.
    setTimeout(() => window.print(), 250);
  }, []);

  return (
    <PrintContext.Provider value={{ shouldPrintDetails, printCv }}>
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
