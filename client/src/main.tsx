import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import App from "@/App";
import { Provider } from "react-redux";
import "@/index.css";
import { store } from "@app/store";
import ThemeProvider from "@theme/ThemeProvider";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <Provider store={store}>
      <ThemeProvider>
        <App />
      </ThemeProvider>
    </Provider>
  </StrictMode>
);
