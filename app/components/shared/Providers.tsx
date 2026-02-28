"use client";

import { Toaster } from "sonner";
import { ThemeProvider } from "./ThemeProvider";
import { CompareBar } from "./CompareBar";

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <ThemeProvider>
      {children}
      <CompareBar />
      <Toaster
        position="bottom-right"
        toastOptions={{
          style: {
            background: "#1C1C1E",
            border: "1px solid rgba(184,150,62,0.2)",
            color: "#D4C5B0",
            fontFamily: "'Cormorant SC', serif",
            fontSize: "13px",
            letterSpacing: "0.05em",
          },
        }}
      />
    </ThemeProvider>
  );
}
