import { Outlet } from "react-router-dom";
import Navbar from "./Navbar";
import Footer from "./Footer";
import { useTheme } from "../context/ThemeContext";

export default function Layout() {
  const { bg, text } = useTheme();
  return (
    <div dir="rtl" className={`${bg} ${text} min-h-screen transition-colors duration-300 font-body`}>
      <Navbar />
      <Outlet />
      <Footer />
    </div>
  );
}
