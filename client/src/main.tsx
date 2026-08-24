import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router";
import { QueryClientProvider } from "@tanstack/react-query";

import "@fontsource-variable/cormorant-garamond";
import "@fontsource-variable/manrope";

import App from "./App";
import ShopProvider from "./context/ShopProvider";
import { queryClient } from "./config/queryClient";

import "./styles/global.css";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <QueryClientProvider client={queryClient}>
      <BrowserRouter>
        <ShopProvider>
          <App />
        </ShopProvider>
      </BrowserRouter>
    </QueryClientProvider>
  </StrictMode>,
);
