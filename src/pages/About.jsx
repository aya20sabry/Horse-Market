import { Compass, Mail, Target } from "lucide-react";
import SectionEyebrow from "../components/SectionEyebrow";
import { IMG } from "../data/content";
import { useTheme } from "../context/ThemeContext";
import about1 from "../assets/about1.jpg";
import about2 from "../assets/about2.jpg";
import { useTranslation } from "react-i18next";

export default function About() {
  const { isDark, muted, border, surface } = useTheme();
  const { t } = useTranslation();

  return (
    <section id="about" className="pt-40 pb-24 relative">
      <div className="max-w-6xl mx-auto text-center mb-14">
        <span className="text-sm text-base font-almarai">{t("about.eyebrow")}</span>

        <div className="flex items-center justify-center mt-2">
          <div className="w-20 h-[2px] bg-[#616161] relative">
            <span className="absolute left-1/2 -translate-x-1/2 -top-[3px] w-2 h-2 rounded-full bg-[#616161]"></span>
          </div>
        </div>

        <div className="text-2xl mt-4 text-base font-almarai">{t("about.headline")}</div>
      </div>

      <div className="max-w-6xl mx-auto px-7 grid lg:grid-cols-2 gap-16 items-center">
        {/* TEXT SIDE */}
        <div className="text-right order-1 lg:order-2">
          <h2 className="font-display font-black font-almarai text-xl md:text-2xl leading-[1.4] mt-4 mb-6">
            {t("about.title")}
          </h2>

          <p className={`text-sm text-base font-almarai leading-8 mb-5 ${muted}`}>
            {t("about.paragraph1")}
          </p>

          <p className={`text-sm font-almarai text-base leading-8 mb-10 ${muted}`}>
            {t("about.paragraph2")}
          </p>

          <div className="grid grid-cols-2 gap-5">
            <div className={`rounded-2xl p-5`}>
              <div className="flex">
                <div className="w-12 h-12 rounded-3xl bg-[#616161] text-[#2B2B2B] flex items-center justify-center mb-4">
                  <Mail size={22} />
                </div>

                <h4 className="font-bold text-base font-almarai pt-3 px-2 text-[#616161] text-sm mb-2">
                  {t("about.missionTitle")}
                </h4>
              </div>
              <p className={`text-xs text-base font-almarai leading-6 ${muted}`}>
                {t("about.missionText")}
              </p>
            </div>
            <div className={`rounded-2xl p-5`}>
              <div className="flex">
                <div className="w-12 h-12 rounded-3xl bg-[#616161] text-[#2B2B2B] flex items-center justify-center mb-4">
                  <Target size={22} />
                </div>

                <h4 className="font-bold text-[#616161] pt-3 px-2 text-sm mb-2">
                  {t("about.goalsTitle")}
                </h4>
              </div>

              <p className={`text-xs text-base leading-6 ${muted}`}>{t("about.goalsText")}</p>
            </div>
          </div>
        </div>

        {/* IMAGE SIDE */}
        <div className="relative order-2 lg:order-1 flex justify-center lg:justify-end">
          {/* MAIN IMAGE */}
          <div className="relative w-full max-w-[430px]">
            <img
              src={about1}
              alt={t("about.mainImageAlt")}
              className={`w-full h-[500px] object-cover rounded-[28px] border ${border} shadow-[0_25px_60px_rgba(0,0,0,0.45)]`}
            />

            {/* +10 CARD */}
            <div className="absolute -top-5 -right-5 bg-gradient-to-r to-[#616161] from-[#2B2B2B]   rounded-2xl px-2 py-2 text-white shadow-2xl border border-[#0B0B0B] min-w-[110px] text-center">
              <div className=" to-[#2B2B2B] from-[#2B2B2B]] px-14 py-6 rounded-2xl">
                <div className="font-display text-3xl font-black leading-none mb-1">
                  {t("about.experienceYears")}
                </div>

                <div className="text-[11px] font-medium opacity-90">{t("about.experienceLabel")}</div>
              </div>
            </div>

            {/* SMALL FLOATING IMAGE */}
            <div className="absolute -bottom-7 left-0 bg-[#0B0B0B] p-2 rounded-2xl shadow-2xl border-[#0B0B0B]">
              <img
                src={about2}
                alt={t("about.smallImageAlt")}
                className="w-48 h-24 object-cover rounded-xl"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}