import { Quote, Star } from "lucide-react";
import SectionEyebrow from "../components/SectionEyebrow";
import { TESTIMONIALS } from "../data/content";
import { useTheme } from "../context/ThemeContext";
import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";

export default function Testimonials() {
  const { muted, surface } = useTheme();
  const [active, setActive] = useState(1);
  const { t } = useTranslation();

  useEffect(() => {
    const id = setInterval(() => {
      setActive((v) => (v + 1) % TESTIMONIALS.length);
    }, 5500);

    return () => clearInterval(id);
  }, []);

  return (
    <section id="testimonials" className="py-20">
      <div className="max-w-6xl mx-auto text-center mb-14">
        <span className="text-sm text-base font-almarai font-medium">{t("testimonials.eyebrow")}</span>

        <div className="flex items-center justify-center mt-2">
          <div className="w-20 h-[2px] bg-[#616161] relative">
            <span className="absolute left-1/2 -translate-x-1/2 -top-[3px] w-2 h-2 rounded-full bg-[#616161]"></span>
          </div>
        </div>
        <div className="text-sm font-almarai mt-4 text-base font-medium">{t("testimonials.headline")}</div>
      </div>
      <div className="max-w-6xl mx-auto px-7">
        {/* Cards */}
        <div className="grid md:grid-cols-3 gap-6">
          {TESTIMONIALS.map((tItem, i) => {
            const name = t(`testimonials.items.${tItem.key}.name`);
            return (
              <div
                key={tItem.key}
                className={`rounded-2xl border p-8 transition-all duration-300 ${surface} ${
                  i === active
                    ? "border-red-600 shadow-2xl scale-100 opacity-100"
                    : "scale-95 opacity-70"
                }`}
              >
                <div className="flex items-center gap-3">
                  <div className="flex items-center gap-3">
                    <div className="w-11 h-11 font-almarai rounded-full bg-gradient-to-br from-red-600 to-amber-500 text-white flex items-center justify-center font-bold">
                      {name.charAt(0)}
                    </div>

                    <div>
                      <b className="block font-almarai text-sm">{name}</b>
                      <div className="flex gap-1 pt-2 text-amber-500 mb-4">
                        {Array.from({ length: 5 }).map((_, k) => (
                          <Star key={k} size={14} fill="currentColor" strokeWidth={0} />
                        ))}
                      </div>
                    </div>
                  </div>
                </div>

                <p className={`text-sm font-almarai leading-8 mb-6 min-h-[100px] ${muted}`}>
                  {t(`testimonials.items.${tItem.key}.text`)}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}