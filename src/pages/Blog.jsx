import { ArrowUpLeft, Calendar } from "lucide-react";
import SectionEyebrow from "../components/SectionEyebrow";
import { BLOG, IMG } from "../data/content";
import { useTheme } from "../context/ThemeContext";
import { useTranslation } from "react-i18next";

export default function Blog() {
  const { muted, surface, surface2, border, bg, gold } = useTheme();
  const { t } = useTranslation();

  return (
    <>
      {/* ================= BLOG GRID ================= */}
      <section id="blog" className="py-20 ">
        <div className="max-w-6xl mx-auto text-center mb-14">
          <span className="text-sm font-almarai text-base">{t("blog.eyebrow")}</span>

          <div className="flex items-center justify-center mt-2">
            <div className="w-20 h-[2px] bg-[#616161] relative">
              <span className="absolute left-1/2 -translate-x-1/2 -top-[3px] w-2 h-2 rounded-full bg-[#616161]"></span>
            </div>
          </div>
          <div className="font-display pt-2 font-almarai text-xl md:text-3xl leading-snug">
            {t("blog.headline")}
          </div>
        </div>
        <div className="max-w-6xl mx-auto px-7">
          <div className="text-center max-w-xl mx-auto mb-14"></div>
          <div className="grid md:grid-cols-3 gap-8">
            {BLOG.map((b) => {
              const title = t(`blog.items.${b.key}.title`);
              return (
                <div key={b.id} className="group">
                  {/* Image */}
                  <div className="relative overflow-hidden rounded-3xl">
                    <img
                      src={b.img}
                      alt={title}
                      className="w-full h-[500px] object-cover transition duration-400 group-hover:scale-105"
                    />

                    {/* Arrow */}
                    <div className="absolute -bottom-7 left-0 bg-[#0B0B0B] from-red-600 to-red-800 rounded-2xl px-2 mr-15 py-2 text-white shadow-2xl border border-[#0B0B0B] min-w-[110px] text-center">
                      <div className="bg-[#616161] px-8 py-6 rounded-2xl">
                        <div className="font-display text-3xl font-black leading-none mb-1">
                          <ArrowUpLeft size={22} />
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Text */}
                  <div className="pt-5 text-center">
                    <h3 className="text-sm font-almarai leading-7">{title}</h3>

                    <div className="flex px-9 font-almarai items-center gap-2 mt-4 text-xs text-gray-500">
                      <Calendar size={13} />
                      {t(`blog.items.${b.key}.date`)}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}