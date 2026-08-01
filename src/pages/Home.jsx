import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Menu, X, Moon, SunMedium, Compass } from "lucide-react";
// import { ShieldCheck, ArrowLeft } from "lucide-react";
import SectionEyebrow from "../components/SectionEyebrow";
import HorseshoeDivider from "../components/HorseshoeDivider";
import { IMG, AUDIENCES, WHY_US_LEFT, WHY_US_RIGHT } from "../data/content";
import { useTheme } from "../context/ThemeContext";
import WHYUS from "./WHYUS";
import Testimonials from "./Testimonials";
import About from "./About";
import Services from "./Services";
import Blog from "./Blog";
import Contact from "./Contact";
import Hero from "../assets/Hero.png";
import logo2 from "../assets/logo2.png";
import { useTranslation } from "react-i18next";

export default function Home() {
  const { isDark, muted, border, surface, gold, toggleTheme } = useTheme();
  const [menuOpen, setMenuOpen] = useState(false);
  const { t, i18n } = useTranslation();

  const NAV_LINKS = [
    { href: "#home", label: t("nav.home") },
    { href: "#about", label: t("nav.about") },
    { href: "#services", label: t("nav.services") },
    { href: "#blog", label: t("nav.blog") },
  ];

  // Keep the document direction / lang in sync with the active language.
  // NOTE: ideally this lives once at the app root (App.jsx) rather than on a single page.
  useEffect(() => {
    document.documentElement.dir = i18n.language === "ar" ? "rtl" : "ltr";
    document.documentElement.lang = i18n.language;
  }, [i18n.language]);

  return (
    <>
      {/* ================= HERO ================= */}
      <section
        id="home"
        className="relative min-h-[850px] overflow-visible bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: `url(${Hero})`,
        }}
      >
        {/* NAVBAR */}
        <header
          className={`fixed top-0 sm:top-7 left-0 w-full z-50 py-4 sm:py-5 backdrop-blur-md bg-black/40 ${border}`}
        >
          <div className="max-w-6xl mx-auto px-5 sm:px-7 flex items-center justify-between">
            {/* Logo */}
            <Link to="/" className="text-white font-black text-xl shrink-0">
              <img src={logo2} alt="logo" width={70} height={70} className="sm:w-[45px] sm:h-[45px]" />
            </Link>

            {/* Links (desktop) */}
            <nav className="hidden lg:flex gap-8 text-white">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="font-almarai hover:text-red-500 transition-colors"
                >
                  {link.label}
                </a>
              ))}
            </nav>

            {/* Actions */}
            <div className="flex items-center gap-2 sm:gap-3">
              <button
                onClick={toggleTheme}
                aria-label={t("nav.toggleTheme")}
                className={`w-9 h-9 sm:w-10 sm:h-10 rounded-full border ${border} ${surface} flex items-center justify-center ${gold} shrink-0`}
              >
                {isDark ? <SunMedium size={18} /> : <Moon size={18} />}
              </button>

              <Link
                to="/contact"
                className="hidden sm:block font-almarai bg-[#616161] text-white px-5 py-2 rounded-full whitespace-nowrap hover:bg-[#616161] transition-colors"
              >
                {t("nav.contact")}
              </Link>

              {/* Language switcher */}
              <div className="hidden sm:flex items-center gap-1 rounded-full border border-white/20 p-1">
                <button
                  onClick={() => i18n.changeLanguage("ar")}
                  className={`px-3 py-1 rounded-full text-xs font-almarai transition-colors ${
                    i18n.language === "ar" ? "bg-[#616161] text-white" : "text-white/70"
                  }`}
                >
                  {t("nav.langAr")}
                </button>
                <button
                  onClick={() => i18n.changeLanguage("en")}
                  className={`px-3 py-1 rounded-full text-xs transition-colors ${
                    i18n.language === "en" ? "bg-[#616161] text-white" : "text-white/70"
                  }`}
                >
                  {t("nav.langEn")}
                </button>
              </div>

              <button
                onClick={() => setMenuOpen((prev) => !prev)}
                aria-label={t("nav.openMenu")}
                aria-expanded={menuOpen}
                className="lg:hidden text-white w-9 h-9 flex items-center justify-center shrink-0"
              >
                {menuOpen ? <X size={25} /> : <Menu size={25} />}
              </button>
            </div>
          </div>

          {/* Mobile menu panel */}
          <div
            className={`lg:hidden overflow-hidden transition-[max-height,opacity] duration-300 ease-in-out ${
              menuOpen ? "max-h-[30rem] opacity-100 mt-4" : "max-h-0 opacity-0"
            }`}
          >
            <nav className="max-w-6xl mx-auto px-5 sm:px-7 flex flex-col gap-1 pb-5">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                  className={`font-almarai text-white text-right py-3 border-b ${border} hover:text-red-500 transition-colors`}
                >
                  {link.label}
                </a>
              ))}

              <div className="flex items-center gap-2 mt-3">
                <button
                  onClick={() => i18n.changeLanguage("ar")}
                  className={`flex-1 py-2 rounded-full text-sm font-almarai border ${border} ${
                    i18n.language === "ar" ? "bg-[#616161] text-white" : "text-white/70"
                  }`}
                >
                  {t("nav.langAr")}
                </button>
                <button
                  onClick={() => i18n.changeLanguage("en")}
                  className={`flex-1 py-2 rounded-full text-sm border ${border} ${
                    i18n.language === "en" ? "bg-[#616161] text-white" : "text-white/70"
                  }`}
                >
                  {t("nav.langEn")}
                </button>
              </div>

              <Link
                to="/contact"
                onClick={() => setMenuOpen(false)}
                className="font-almarai text-center bg-[#616161] text-white px-5 py-3 rounded-full mt-4 hover:bg-[#616161] transition-colors"
              >
                {t("nav.contact")}
              </Link>
            </nav>
          </div>
        </header>

        {/* Overlay */}
        <div className="absolute inset-0 bg-black/45"></div>

        <div className="relative z-10 max-w-6xl mx-auto px-5 sm:px-7 h-auto py-32 sm:py-0 sm:h-[700px] flex items-center">
          <div className="w-full lg:w-1/2 ml-auto text-right">
            <h2
              style={{ fontFamily: "Almarai", fontWeight: 400, lineHeight: "100%" }}
              className="text-white mt-5 text-3xl sm:text-4xl md:text-[50px]"
            >
              {t("hero.title")}
            </h2>

            <h1
              style={{ fontFamily: "Almarai", fontWeight: 400, lineHeight: "100%" }}
              className="text-white mt-5 text-4xl sm:text-5xl md:text-[60px]"
            >
              <span className="text-[#616161]"> {t("hero.subtitlePrefix")} </span>
              {t("hero.subtitleMid")}
              <span className="text-[#616161]">{t("hero.subtitleSuffix")}</span>
            </h1>

            <p className={`mt-8 max-w-lg font-almarai leading-8 ${muted} mx-auto lg:mx-0`}>
              {t("hero.description")}
            </p>

            <div className="flex gap-4 mt-10 justify-stART">
              <Link
                to="/about"
                className="px-7 py-3 font-almarai rounded-lg border border-[#616161] text-[#616161] hover:bg-[#616161] hover:text-white duration-300"
              >
                {t("hero.learnMore")}
              </Link>
            </div>
          </div>
        </div>

        {/* Feature Card */}
        <div className="relative sm:absolute sm:left-1/2 sm:-translate-x-1/2 sm:-bottom-20 w-full max-w-6xl px-5 sm:px-17 z-30 mt-10 sm:mt-0">
          <div
            className={`grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 rounded-2xl border ${border} bg-black/85 overflow-hidden`}
          >
            {AUDIENCES.map((item) => (
              <div
                key={item.key}
                className={`flex flex-col justify-center items-center gap-3 sm:gap-4 py-6 sm:py-8 border-r border-b lg:border-b-0 ${border}`}
              >
                <item.icon size={28} className="text-[616161]" />
                <span className={`text-xs sm:text-sm font-almarai text-center px-2 ${muted}`}>
                  {t(`audiences.${item.key}`)}
                </span>
              </div>
            ))}
            <div className="col-span-2 sm:col-span-3 lg:col-span-1 bg-gradient-to-r to-[#616161] from-[#2B2B2B] p-2 rounded-2xl flex flex-col justify-center items-center text-white p-7">
              <h3 className="mt-4 font-almarai font-bold text-lg">{t("hero.customPlatformTitle")}</h3>
              <span className="text-sm font-almarai">{t("hero.customPlatformDesc")}</span>
            </div>
          </div>
        </div>
      </section>
      {/* <div className="max-w-6xl  py-4 mt-120 px-7"> qq<HorseshoeDivider /></div> */}
      <About />

      <Services />

      <WHYUS />

      <Testimonials />
      <Blog />

      <Contact />
    </>
  );
}