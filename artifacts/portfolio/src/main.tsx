import { createRoot } from "react-dom/client";
import App from "./App";
import "./index.css";
import { LanguageProvider } from "./context/LanguageContext";
import { ContentProvider } from "./context/ContentContext";

createRoot(document.getElementById("root")!).render(
  <LanguageProvider>
    <ContentProvider>
      <App />
    </ContentProvider>
  </LanguageProvider>
);
