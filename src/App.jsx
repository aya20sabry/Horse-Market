import { BrowserRouter, Routes, Route } from "react-router-dom";
import { ThemeProvider } from "./context/ThemeContext";
import Layout from "./components/Layout";
import Home from "./pages/Home";
import { useEffect } from "react";
import { useTranslation } from "react-i18next";


export default function App() {
  const { i18n } = useTranslation();

useEffect(() => {
  document.documentElement.dir =
    i18n.language === "ar" ? "rtl" : "ltr";

  document.documentElement.lang = i18n.language;
}, [i18n.language]);
  return (
    <ThemeProvider>
      <BrowserRouter>
        <Routes>
          <Route element={<Layout />}>
            <Route path="/" element={<Home />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </ThemeProvider>
  );
}