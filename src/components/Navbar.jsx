import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Mail, Phone, Facebook, Instagram, Twitter, Menu, X, Moon, SunMedium, ArrowLeft } from "lucide-react";
import HorsemarkIcon from "./HorsemarkIcon";
import { NAV_LINKS } from "../data/content";
import { useTheme } from "../context/ThemeContext";

export default function Navbar() {
  const { isDark, toggleTheme, bg, text, muted, surface, border, gold, goldBg } = useTheme();
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();

  return (
    <>
      {/* TOP BAR */}
      <div className={`${isDark ? "bg-gradient-to-l from-red-950 to-neutral-950" : "bg-gradient-to-l from-red-700 to-stone-200"} py-2 text-xs ${isDark ? "text-stone-200" : "text-white"}`}>
        <div className="max-w-6xl mx-auto px-7 flex items-center justify-between">
          <div  className="flex px-6">
          <span className="flex  font-almarai px-2 sm:flex items-center gap-1.5"><Phone size={13} /> 0549119257</span>
           <span className="flex  font-almarai items-center gap-1.5"><Mail size={13} /> info@horse.com</span>
          </div>

          <div className="flex gap-3">
            <a href="#" className="opacity-80 hover:opacity-100"><Facebook size={14} /></a>
            <a href="#" className="opacity-80 hover:opacity-100"><Instagram size={14} /></a>
            <a href="#" className="opacity-80 hover:opacity-100"><Twitter size={14} /></a>
           
          </div>
        </div>
      </div>



      {menuOpen && (
        <div className={`fixed inset-0 z-50 ${bg} flex flex-col p-7 gap-8`}>
          <button className="self-start" onClick={() => setMenuOpen(false)}><X size={26} /></button>
          <ul className="flex  font-almarai flex-col gap-6">
            {[...NAV_LINKS, { label: "تواصل معنا", href: "/contact" }].map((l) => (
              <li key={l.href}>
                <Link to={l.href} onClick={() => setMenuOpen(false)} className="text-xl font-bold font-display">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      )}
    </>
  );
}
