import { Quote, Star } from "lucide-react";
import { useState, useEffect } from "react";
import SectionEyebrow from "../components/SectionEyebrow";
import HorseshoeDivider from "../components/HorseshoeDivider";
import { SERVICES, TESTIMONIALS } from "../data/content";
import { useTheme } from "../context/ThemeContext";
import { useTranslation } from "react-i18next";

export default function Services() {
  const { muted, surface } = useTheme();
  const [active, setActive] = useState(1);
  const { t } = useTranslation();

  useEffect(() => {
    const id = setInterval(() => setActive((v) => (v + 1) % TESTIMONIALS.length), 5500);
    return () => clearInterval(id);
  }, []);

  return (
    <>
      {/* ================= SERVICES ================= */}
      <section id="services" className="py-20 ">
        <div className="max-w-6xl mx-auto text-center mb-14">
          <span className="text-sm text-base font-almarai font-medium">{t("services.eyebrow")}</span>

          <div className="flex items-center justify-center mt-2">
            <div className="w-20 h-[2px] bg-red-600 relative">
              <span className="absolute left-1/2 -translate-x-1/2 -top-[3px] w-2 h-2 rounded-full bg-red-600"></span>
            </div>
          </div>
          <div className="font-display pt-2 font-almarai text-xl md:text-3xl leading-snug">
            {t("services.headline")}
          </div>
        </div>
        <div className="max-w-6xl mx-auto px-7">
          <div className="grid font-almarai sm:grid-cols-2 lg:grid-cols-4 gap-8 mt-16">
            {SERVICES.map((s) => (
              <div
                key={s.key}
                className="relative rounded-2xl font-almarai border border-[#C4202B30] pt-14 pb-8 px-6 text-center transition-all duration-300 hover:-translate-y-2 hover:border-red-600 hover:shadow-[0_15px_35px_rgba(196,32,43,0.2)]"
              >
                {/* Icon */}
                <div className="absolute -top-8 left-1/2 -translate-x-1/2 z-20">
                  <div className="w-16 h-16 rounded-full bg-gradient-to-br from-red-600 to-red-800 text-white flex items-center justify-center shadow-xl border-4 border-[#111111]">
                    <s.icon size={28} />
                  </div>
                </div>

                {/* Title */}
                <h3 className="font-bold font-almarai text-lg mt-2 mb-3">
                  {t(`services.items.${s.key}.title`)}
                </h3>

                {/* Description */}
                <p className={`text-sm font-almarai leading-7 ${muted}`}>
                  {t(`services.items.${s.key}.desc`)}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}