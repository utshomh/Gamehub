import { StrictMode } from "react";
import { createRoot } from "react-dom/client";

import "./styles/main.css";
import AuthProvider from "./providers/AuthProvider";
import AppRouter from "./router/AppRouter";
import ToastProvider from "./providers/ToastProvider";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <ToastProvider>
      <AuthProvider>
        <AppRouter />
      </AuthProvider>
    </ToastProvider>
  </StrictMode>
);
