import { Link } from "react-router-dom";
import { Mail, Phone, MapPin, Facebook, Instagram } from "lucide-react";
import HorsemarkIcon from "./HorsemarkIcon";
import { NAV_LINKS } from "../data/content";
import { useTheme } from "../context/ThemeContext";
import footer from "../assets/footer.png";
import logo2 from "../assets/logo2.png";
import { useTranslation } from "react-i18next";

export default function Footer() {
  const { border, surface, muted, gold, goldBg } = useTheme();
  const { t } = useTranslation();

  return (
    <footer
      style={{
        backgroundImage: `
    linear-gradient(rgba(0,0,0,.65), rgba(0,0,0,.55)),
    url(${footer})
  `,
      }}
      className={`border-t ${border} ${surface} overflow-visible bg-cover bg-center bg-no-repeat`}
    >
      <div className="max-w-6xl mx-auto px-7 py-12 grid md:grid-cols-3 gap-10">
        <div>
          <div className="flex items-center gap-2.5 mb-4">
            <img src={logo2} alt={t("footer.logoAlt")} height={150} width={150} />
          </div>
          <p className={`text-sm text-base font-almarai leading-8 mb-5 max-w-xs `}>
            {t("footer.description")}
          </p>
          <div className="flex gap-2.5">
            <a
              href="#"
              className={`w-9 h-9 rounded-lg border flex items-center justify-center ${border} text-base hover:${gold}`}
            >
              <Facebook size={16} />
            </a>
            <a
              href="#"
              className={`w-9 h-9 rounded-lg border flex items-center justify-center ${border} text-base hover:${gold}`}
            >
              <Instagram size={16} />
            </a>
          </div>
        </div>
        <div className="mt-40">
          <h5 className="font-bold font-almarai text-base mb-5">{t("footer.quickLinksTitle")}</h5>
          <ul className="flex font-almarai flex-col gap-3.5">
            {[...NAV_LINKS, { key: "contact", href: "#contact" }].map((l) => (
              <li key={l.href}>
                <a href={l.href} className={`text-sm text-base hover:${gold}`}>
                  {t(`nav.${l.key}`)}
                </a>
              </li>
            ))}
          </ul>
        </div>
        <div className="mt-40">
          <h5 className="font-bold font-almarai text-base mb-5">{t("footer.otherInfoTitle")}</h5>
          <ul className="flex flex-col gap-4">
            <li className={`flex items-center gap-2.5 text-sm text-base`}>
              <Mail size={16} className="text-[#616161]" />
              info@horse.com
            </li>
            <li className={`flex items-center gap-2.5 text-sm text-base`}>
              <Phone size={16} className="text-[#616161]" />
              0549119257
            </li>
            <li className={`flex items-center gap-2.5 text-sm text-base`}>
              <MapPin size={16} className="text-[#616161]" />
              {t("footer.address")}
            </li>
          </ul>
        </div>
      </div>
      <div className={`text-center font-almarai text-xs py-6 border-t ${border} text-base`}>
        {t("footer.copyright")}
      </div>
    </footer>
  );
}