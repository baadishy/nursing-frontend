import { useEffect } from "react";
import { RouterProvider } from "react-router";
import { router } from "./routes";
import { loadStoredToken } from "@/services/api";
import { LanguageProvider } from "../contexts/LanguageContext";
import { LanguageSwitch } from "./components/LanguageSwitch";

const detectDefaultLang = (): "ar" | "en" => {
  if (typeof navigator !== "undefined") {
    const l = navigator.language || navigator.languages?.[0] || "en";
    if (l.toLowerCase().startsWith("ar")) return "ar";
  }
  return "en";
};

export default function App() {
  useEffect(() => {
    loadStoredToken();
  }, []);

  return (
    <LanguageProvider defaultLang={detectDefaultLang()}>
      <LanguageSwitch />
      <RouterProvider router={router} />
    </LanguageProvider>
  );
}
