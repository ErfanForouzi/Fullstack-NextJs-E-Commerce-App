"use client";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { useState } from "react";
import { DarkModeProvider } from "./DarkModeContext";


export default function Providers({ children }) {
  const [queryClient] = useState(() => new QueryClient());

  return (
    <QueryClientProvider client={queryClient}>
      <DarkModeProvider>
      {children}
      </DarkModeProvider>
    </QueryClientProvider>
  );
}
